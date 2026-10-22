"use client";
import { useEffect, useRef, useState } from "react";

const seenKey = "insight-buzz-intro-seen";
const fadeMs = 700;

// Runs before first paint so returning visitors (same tab) and reduced-motion
// users never see the overlay flash.
const guard = `try{if(sessionStorage.getItem("${seenKey}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

const pageSelector = ".skip-link, .header, main, footer";

export function Intro() {
  const video = useRef<HTMLVideoElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [phase, setPhase] = useState<"playing" | "closing" | "done">("playing");
  const [progress, setProgress] = useState(0);
  const [stalled, setStalled] = useState(false);

  function setPageInert(inert: boolean) {
    document
      .querySelectorAll<HTMLElement>(pageSelector)
      .forEach((el) => (el.inert = inert));
  }

  function finish() {
    if (phase !== "playing") return;
    try {
      sessionStorage.setItem(seenKey, "true");
    } catch {
      /* Storage restrictions must not block the website. */
    }
    video.current?.pause();
    setPhase("closing");
    setPageInert(false);
    timers.current.push(
      setTimeout(() => {
        setPhase("done");
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }, fadeMs),
    );
  }

  useEffect(() => {
    if (document.documentElement.dataset.intro === "skip") {
      // Unmount so the hidden video never loads.
      queueMicrotask(() => setPhase("done"));
      return;
    }
    setPageInert(true);
    const media = video.current;
    if (media) {
      media.muted = true;
      media.play().catch(() => setStalled(true));
    }
    // If the video cannot start (slow network, blocked autoplay), don't trap the visitor.
    const guardTimer = setTimeout(() => {
      if (!media || media.readyState < 3 || media.paused) setStalled(true);
    }, 5000);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    document.addEventListener("keydown", onKey);
    const pending = timers.current;
    return () => {
      clearTimeout(guardTimer);
      pending.forEach(clearTimeout);
      document.removeEventListener("keydown", onKey);
      setPageInert(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "done") return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: guard }} />
      <div
        className={`intro ${phase === "closing" ? "is-closing" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Welcome to Insight Buzz"
      >
        <video
          ref={video}
          className="intro-video"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/media/intro-v3-poster.webp"
          aria-hidden="true"
          onTimeUpdate={(e) =>
            setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))
          }
          onEnded={finish}
          onError={finish}
        >
          <source src="/media/intro-v3.webm" type="video/webm" />
          <source src="/media/intro-v3.mp4" type="video/mp4" />
        </video>
        <div className="intro-top">
          <span>Insight Buzz · Welcome</span>
        </div>
        <button className="button secondary intro-skip" autoFocus onClick={finish}>
          Skip intro <span aria-hidden="true">→</span>
        </button>
        {stalled && (
          <div className="intro-fallback">
            <p>Your introduction to Insight Buzz</p>
            <button className="button" onClick={finish}>
              Enter website <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
        <div className="intro-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
      <noscript>
        <style>{".intro{display:none!important}"}</style>
      </noscript>
    </>
  );
}
