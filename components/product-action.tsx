"use client";
import { useRef } from "react";
export function ProductAction({
  name,
  href,
}: {
  name: string;
  href: string | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (href)
    return (
      <a
        className="text-link"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Explore {name} <span aria-hidden="true">↗</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <>
      <button className="text-link" onClick={() => dialog.current?.showModal()}>
        Explore {name} <span aria-hidden="true">↗</span>
      </button>
      <dialog
        aria-label="EnterpriseAI is in development"
        className="product-dialog"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-content">
          <span className="eyebrow">WHAT’S NEXT</span>
          <h2>Intelligence in the making.</h2>
          <p>
            EnterpriseAI is currently in development. Talk to our team about
            your enterprise AI needs while we prepare for launch.
          </p>
          <a
            className="button"
            href="#contact"
            onClick={() => dialog.current?.close()}
          >
            Talk to our team ↗
          </a>
          <button
            className="dialog-close"
            aria-label="Close EnterpriseAI information"
            onClick={() => dialog.current?.close()}
          >
            ✕
          </button>
        </div>
      </dialog>
    </>
  );
}
