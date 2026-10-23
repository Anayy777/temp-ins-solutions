"use client";
import type { RefObject } from "react";
import { useScroll, useTransform } from "motion/react";

/**
 * Eases a pinned section back into normal scrolling. Over the last `length`
 * vh of the pin the content starts drifting up, slowly at first, and reaches
 * the page's own speed exactly when the pin releases, so there is no sudden
 * jump from "barely moving" to "full speed".
 */
export function usePinExit(track: RefObject<HTMLElement | null>, length: number) {
  const { scrollYProgress } = useScroll({
    target: track,
    offset: [`end ${100 + length}%`, "end end"],
  });
  // Distance travelled under constant acceleration: speed goes from 0 to 1×.
  return useTransform(scrollYProgress, (e) => `${(-length / 2) * e * e}vh`);
}
