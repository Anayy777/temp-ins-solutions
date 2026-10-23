"use client";
import { MotionConfig, motion } from "motion/react";
import { statistics } from "@/lib/site";

/** Seconds between one figure popping up and the next. */
const stagger = 0.25;

/** Each figure pops up in turn once the row is on screen. */
export function Statistics() {
  return (
    <MotionConfig reducedMotion="user">
      <dl className="statistics">
        {statistics.map(([value, label], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.6, y: 28 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 13,
              delay: i * stagger,
              opacity: { duration: 0.6, delay: i * stagger },
            }}
          >
            <dd>{value}</dd>
            <dt>{label}</dt>
          </motion.div>
        ))}
      </dl>
      <motion.p
        className="stats-note"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.6, delay: statistics.length * stagger }}
      >
        Company-reported figures.
      </motion.p>
    </MotionConfig>
  );
}
