"use client";
import { useRef } from "react";

/** Opt-in welcome video. The source is attached only when the visitor asks for it. */
export function IntroDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  function open() {
    const el = video.current;
    if (el && !el.querySelector("source")) {
      for (const [src, type] of [
        ["/media/intro.webm", "video/webm"],
        ["/media/intro.mp4", "video/mp4"],
      ]) {
        const s = document.createElement("source");
        s.src = src;
        s.type = type;
        el.appendChild(s);
      }
      el.load();
    }
    dialog.current?.showModal();
    el?.play().catch(() => {});
  }
  function close() {
    video.current?.pause();
    dialog.current?.close();
  }

  return (
    <>
      <button className="about-link" onClick={open}>
        <span className="play-icon" aria-hidden="true">
          ▶
        </span>
        Watch our 10-second intro
      </button>
      <dialog
        ref={dialog}
        className="video-dialog"
        aria-label="Insight Buzz introduction video"
        onClose={() => video.current?.pause()}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          poster="/media/intro-poster.webp"
        />
        <button className="dialog-close" aria-label="Close video" onClick={close}>
          ✕
        </button>
      </dialog>
    </>
  );
}
