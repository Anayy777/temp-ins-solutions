"use client";
import { useEffect, useRef, useState } from "react";
const sessionKey = "insight-buzz-intro-seen";
export function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [closing, setClosing] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const started = useRef(false);
  function finish(animate = false) {
    video.current?.pause();
    const close = () => {
      dialog.current?.close();
      document.body.style.overflow = "";
      setLoaded(false);
      (previousFocus.current?.isConnected &&
      previousFocus.current !== document.body
        ? previousFocus.current
        : document.getElementById("main-content")
      )?.focus({ preventScroll: true });
    };
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setClosing(true);
      timer.current = setTimeout(close, 350);
    } else close();
  }
  useEffect(() => {
    let active = true;
    try {
      if (!started.current && sessionStorage.getItem(sessionKey)) return;
      sessionStorage.setItem(sessionKey, "true");
    } catch {
      /* Storage restrictions must not block the website. */
    }
    if (!started.current)
      previousFocus.current = document.activeElement as HTMLElement;
    started.current = true;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    // Source is attached only for the first visit, avoiding repeat video downloads.
    const media = video.current;
    if (media) {
      media.src = "/media/intro.mp4";
      media.muted = true;
      media
        .play()
        .then(() => {
          if (active) setBlocked(false);
        })
        .catch(() => {
          if (active) setBlocked(true);
        });
    }
    const timeout = setTimeout(() => {
      if (media && media.readyState < 2) setBlocked(true);
    }, 6000);
    return () => {
      active = false;
      clearTimeout(timeout);
      if (timer.current) clearTimeout(timer.current);
      media?.pause();
      document.body.style.overflow = "";
    };
  }, []);
  function play() {
    video.current
      ?.play()
      .then(() => setBlocked(false))
      .catch(() => setBlocked(true));
  }
  return (
    <dialog
      ref={dialog}
      className={`intro ${closing ? "intro-closing" : ""}`}
      aria-label="Welcome to Insight Buzz"
      onCancel={(e) => {
        e.preventDefault();
        finish();
      }}
    >
      <video
        ref={video}
        muted
        playsInline
        preload="none"
        poster="/media/intro-poster.webp"
        onCanPlay={() => setLoaded(true)}
        onEnded={() => finish(true)}
        onError={() => finish()}
        onPause={() => setPaused(true)}
        onPlay={() => setPaused(false)}
        aria-label="Insight Buzz introduction"
      />
      <div className="intro-top">
        <span>INSIGHT BUZZ · WELCOME</span>
        <button className="button secondary" autoFocus onClick={() => finish()}>
          Skip intro <span aria-hidden="true">↗</span>
        </button>
      </div>
      {blocked && (
        <div className="intro-fallback">
          <p>Your introduction to Insight Buzz</p>
          <div className="actions">
            <button className="button" onClick={play}>
              Play intro
            </button>
            <button className="button secondary" onClick={() => finish()}>
              Enter website
            </button>
          </div>
        </div>
      )}
      <div className="intro-controls">
        <button
          onClick={() => {
            if (video.current) {
              video.current.muted = !muted;
              setMuted(!muted);
            }
          }}
          aria-label={muted ? "Unmute intro" : "Mute intro"}
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
        <button
          disabled={!loaded && !blocked}
          onClick={() => (paused ? play() : video.current?.pause())}
          aria-label={paused ? "Play intro" : "Pause intro"}
        >
          {paused ? "Play" : "Pause"}
        </button>
        <span>Press Esc to enter website</span>
      </div>
    </dialog>
  );
}
