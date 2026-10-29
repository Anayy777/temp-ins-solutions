"use client";
import { useEffect } from "react";

/**
 * Pauses the looping animations of any `[data-pause-offscreen]` area while it
 * is scrolled out of view, so the GPU rests while the visitor reads elsewhere.
 * CSS loops stop through the `is-offscreen` class; SVG <animate*> loops are
 * paused on the element itself. Each area resumes exactly where it left off.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const areas = document.querySelectorAll<HTMLElement>("[data-pause-offscreen]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.classList.toggle("is-offscreen", !isIntersecting);
          target.querySelectorAll("svg").forEach((svg) =>
            isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations(),
          );
        }
      },
      // A small margin restarts things just before they scroll back in.
      { rootMargin: "100px 0px" },
    );
    areas.forEach((area) => observer.observe(area));
    return () => observer.disconnect();
  }, []);

  return null;
}
