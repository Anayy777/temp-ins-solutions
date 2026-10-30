"use client";
import { useEffect, useRef, useState } from "react";

const seenKey = "insight-buzz-intro-seen";
const fadeMs = 700;

// Runs before first paint so returning visitors (same tab) and reduced-motion
// users never see the overlay flash.
const guard = `try{if(sessionStorage.getItem("${seenKey}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

const pageSelector = ".skip-link, .header, main, footer";
const tallScreen = "(max-aspect-ratio: 3/2)";

export function Intro() {
  const video = useRef<HTMLVideoElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [phase, setPhase] = useState<"playing" | "closing" | "done">("playing");
  const [progress, setProgress] = useState(0);
  const [stalled, setStalled] = useState(false);
  const [muted, setMuted] = useState(false);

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
    if (phase === "done") {
      window.dispatchEvent(new Event("insight-intro-finished"));
    }
  }, [phase]);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "skip") {
      // Unmount so the hidden video never loads.
      queueMicrotask(() => setPhase("done"));
      return;
    }
    setPageInert(true);
    const media = video.current;
    if (media) {
      // Try with sound first. Browsers block unmuted autoplay until the visitor
      // has interacted with the site, so fall back to muted; the toggle restores it.
      media.muted = false;
      media.play().catch((error: DOMException) => {
        // Other errors (an interrupted load) are left to the stall guard below.
        if (error.name !== "NotAllowedError") return;
        media.muted = true;
        setMuted(true);
        media.play().catch(() => setStalled(true));
      });
    }
    // If the video cannot start (slow network, blocked autoplay), don't trap the visitor.
    const guardTimer = setTimeout(() => {
      if (!media || media.readyState < 3 || media.paused) setStalled(true);
    }, 5000);
    const pending = timers.current;
    return () => {
      clearTimeout(guardTimer);
      pending.forEach(clearTimeout);
      setPageInert(false);
    };
  }, []);

  // Escape skips the intro only while it is playing. The component stays
  // mounted after it ends, so the listener must go with the phase, not unmount;
  // otherwise later Escape presses (closing a dialog, the menu) would replay
  // the closing step and pull focus to the main content.
  useEffect(() => {
    if (phase !== "playing" || document.documentElement.dataset.intro === "skip") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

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
          playsInline
          preload="auto"
          aria-hidden="true"
          onTimeUpdate={(e) =>
            setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))
          }
          onEnded={finish}
          onError={finish}
        >
          {/* Phones, tablets and squarish windows get a tall cut that fills the
              screen without cropping the wordmark. Keep the query in step with
              the poster switch in globals.css. */}
          <source src="/media/intro-v3-tall.webm" type="video/webm" media={tallScreen} />
          <source src="/media/intro-v3-tall.mp4" type="video/mp4" media={tallScreen} />
          <source src="/media/intro-v3.webm" type="video/webm" />
          <source src="/media/intro-v3.mp4" type="video/mp4" />
        </video>
        <div className="intro-top">
          <span>Insight Buzz · Welcome</span>
          <button
            type="button"
            className="intro-sound"
            aria-label="Sound"
            aria-pressed={!muted}
            title={muted ? "Turn sound on" : "Turn sound off"}
            onClick={() => {
              const media = video.current;
              if (!media) return;
              media.muted = !muted;
              setMuted(!muted);
              if (media.paused) media.play().catch(() => {});
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              {muted ? (
                <path d="M16 9.5l5 5M21 9.5l-5 5" />
              ) : (
                <path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
              )}
            </svg>
          </button>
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
