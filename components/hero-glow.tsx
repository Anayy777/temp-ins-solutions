"use client";
import { useEffect, useRef } from "react";

/** Where the glow rests when the pointer is away, as a share of the hero. */
const REST = { x: 0.68, y: 0.92 };

/**
 * The hero's light source. It eases toward the pointer while the pointer is
 * over the hero stage and drifts back to its resting spot when the pointer leaves.
 * Only a transform changes, so no layout or repaint of the gradient is needed.
 */
export function HeroGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    const hero = el?.parentElement;
    if (!el || !hero) return;

    const place = (x: number, y: number, box: DOMRect) =>
      (el.style.transform = `translate3d(${x * box.width}px, ${y * box.height}px, 0) translate(-50%, -50%)`);

    let box = hero.getBoundingClientRect();
    const current = { ...REST };
    const target = { ...REST };
    place(current.x, current.y, box);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let frame = 0;
    const step = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      place(current.x, current.y, box);
      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    // Tracked on the document so the glow also follows the pointer across the nav bar.
    const move = (e: PointerEvent) => {
      box = hero.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      target.x = inside ? x : REST.x;
      target.y = inside ? y : REST.y;
      run();
    };
    const leave = () => {
      target.x = REST.x;
      target.y = REST.y;
      run();
    };
    const resize = () => {
      box = hero.getBoundingClientRect();
      place(current.x, current.y, box);
    };

    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-drift" />
      <div className="hero-glow" ref={glow} />
      <div className="hero-grain" />
    </div>
  );
}
