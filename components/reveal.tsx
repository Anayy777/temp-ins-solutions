"use client";
import { MotionConfig, motion, type Variants } from "motion/react";

/**
 * The site's basic entrance motion: content plays in once, the first time it
 * scrolls into view. Server components wrap their markup in it, so only this
 * small piece ships to the browser. With reduced motion only fades remain.
 */
const looks = {
  /** Rises into place. */
  up: { hidden: { opacity: 0, y: 32 }, shown: { opacity: 1, y: 0 } },
  /** A rule drawing itself from the left (set transform-origin: left). */
  line: { hidden: { scaleX: 0 }, shown: { scaleX: 1 } },
  /** A small mark popping up. */
  pop: { hidden: { opacity: 0, scale: 0.3 }, shown: { opacity: 1, scale: 1 } },
} satisfies Record<string, Variants>;

const tags = { div: motion.div, li: motion.li, span: motion.span };
const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  as = "div",
  from = "up",
  delay = 0,
  duration = 0.8,
  className,
  children,
}: {
  as?: keyof typeof tags;
  from?: keyof typeof looks;
  /** Seconds after the element comes into view. */
  delay?: number;
  duration?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const Tag = tags[as] as typeof motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        variants={looks[from]}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration, delay, ease }}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
