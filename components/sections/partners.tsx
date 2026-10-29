"use client";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { partners } from "@/lib/site";

type Partner = (typeof partners)[number];

/** The second pass is a visual duplicate that makes the loop seamless. */
function Track({ items, clone }: { items: readonly Partner[]; clone?: boolean }) {
  return (
    <ul className="partner-track" aria-hidden={clone || undefined}>
      {items.map((partner) => {
        const { name, file, scale } = partner;
        const alt = clone ? "" : name;
        const image = {
          width: 260,
          height: 110,
          sizes: "150px",
          // The rows keep moving, so off-screen logos must not pop in late.
          loading: "eager",
        } as const;
        return (
          <li
            className="partner-logo"
            key={file}
            style={{ "--s": scale } as React.CSSProperties}
          >
            {"dark" in partner ? (
              <>
                <Image
                  className="logo-light"
                  src={`/partners/${file}.png`}
                  alt={alt}
                  {...image}
                />
                <Image
                  className="logo-dark"
                  src={`/partners/dark/${file}.png`}
                  alt={alt}
                  {...image}
                />
              </>
            ) : (
              <Image src={`/partners/${file}.png`} alt={alt} {...image} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Each pass travels its own width before the next one takes its place, so the
 * row needs enough passes to still cover the widest screens mid-cycle.
 * Three covers past 3600px; more only makes the animated row wider than
 * browsers can rasterise in one go, which is what made it blink.
 */
const PASSES = 3;

function Row({
  items,
  reverse,
  x,
}: {
  items: readonly Partner[];
  reverse?: boolean;
  x: MotionValue<number>;
}) {
  return (
    <motion.div className={`partner-row ${reverse ? "is-reverse" : ""}`} style={{ x }}>
      {Array.from({ length: PASSES }, (_, i) => (
        <Track key={i} items={items} clone={i > 0} />
      ))}
    </motion.div>
  );
}

/** Springy enough to glide, damped enough to come to rest without bouncing. */
const settle = { stiffness: 70, damping: 22, mass: 0.7, restDelta: 0.0005 };

export function Partners() {
  // Half the partners travel left, the other half right.
  const half = Math.ceil(partners.length / 2);
  const upper = partners.slice(0, half);
  const lower = partners.slice(half);

  // Scroll-driven arrival: from the section entering the screen until its end
  // reaches the bottom of the screen. The spring makes everything glide and
  // then ease to a stop as the visitor reaches the end of the section.
  const section = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end end"] });
  const smooth = useSpring(scrollYProgress, settle);
  const p = useTransform(smooth, (v) => (still ? 1 : v));
  const upperX = useTransform(p, [0, 1], [-260, 0]);
  const lowerX = useTransform(p, [0, 1], [260, 0]);
  const headY = useTransform(p, [0, 0.7], [48, 0]);
  const headOpacity = useTransform(p, [0.05, 0.55], [0, 1]);
  const headScale = useTransform(p, [0, 0.7], [0.94, 1]);
  const wire = useTransform(p, [0.25, 1], [0, 1]);
  const lift = useTransform(p, [0, 1], [60, 0]);

  return (
    <section
      ref={section}
      className="partners-section"
      aria-labelledby="partners-title"
      data-pause-offscreen
    >
      <div className="partner-sky" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </div>
      <motion.div
        className="container partner-heading"
        style={{ y: headY, opacity: headOpacity, scale: headScale }}
      >
        <div>
          <h2 className="eyebrow" id="partners-title">
            Our network
          </h2>
          <p className="partner-title">
            Organizations and platforms we <em>work alongside.</em>
          </p>
        </div>
      </motion.div>
      <motion.div className="partner-marquee" style={{ y: lift }}>
        <motion.div className="partner-wire" style={{ scaleX: wire }} aria-hidden="true" />
        <Row items={upper} x={upperX} />
        <Row items={lower} reverse x={lowerX} />
      </motion.div>
    </section>
  );
}
