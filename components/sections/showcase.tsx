"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { usePinExit } from "@/components/pin-exit";
import { ProductLink, useOrderedProducts } from "@/components/product-selection";
import type { Product } from "@/lib/product-order";

type Range = [number, number];

/*
 * Scroll timeline of the pinned sequence, in vh of the pinned distance.
 * Scene 1 is already in place when pinning starts; each later scene wipes in
 * from the right, then holds long enough to be read. Every movement is linear
 * in scroll, so the scenes travel at the same pace as the page. The last
 * `exitLength` vh ease the stage back into normal scrolling.
 */
const pinned = 440; // .showcase-track height minus one screen
const exitLength = 60;
const at = (vh: number) => vh / pinned;
const wipes: (Range | null)[] = [null, [at(72), at(160)], [at(232), at(320)]];
/** Where each scene sits fully settled; the scene buttons scroll here. */
const holds = [at(32), at(196), at(350)];
/** The part of the timeline each scene's progress bar fills over. */
const spans: Range[] = [
  [0, at(116)],
  [at(116), at(276)],
  [at(276), at(pinned - exitLength)],
];
/** Evens out wheel notches and trackpad flicks without a noticeable lag. */
const smoothing = { stiffness: 120, damping: 30, mass: 0.5, restDelta: 0.0001 };

function Scene({
  solution,
  index,
  progress,
}: {
  solution: Product;
  index: number;
  progress: MotionValue<number>;
}) {
  const wipe = wipes[index];
  const next = wipes[index + 1];

  // Incoming: the mask edge travels right to left across the previous scene.
  const reveal = useTransform(progress, wipe ?? [0, 1], wipe ? [100, 0] : [0, 0]);
  const clipPath = useMotionTemplate`inset(0 0 0 ${reveal}%)`;
  const edgeX = useMotionTemplate`${reveal}%`;
  const edgeOpacity = useTransform(
    progress,
    wipe ? [wipe[0], wipe[0] + 0.02, wipe[1] - 0.02, wipe[1]] : [0, 1],
    wipe ? [0, 1, 1, 0] : [0, 0],
  );

  // The outgoing scene drifts left while the incoming one settles from the
  // right. Both stay inside the mask, so no frame edge is ever exposed.
  const input = [...(wipe ?? []), ...(next ?? [])];
  const output = [...(wipe ? [6, 0] : []), ...(next ? [0, -4] : [])];
  const shift = useTransform(progress, input, output);
  const x = useMotionTemplate`${shift}%`;

  const settle: Range = wipe ? [wipe[0], wipe[1]] : [0, 0.08];
  const scale = useTransform(progress, settle, [1.04, 1]);
  const shade = useTransform(progress, next ?? [0, 1], next ? [0, 0.35] : [0, 0]);

  const { showcase } = solution;
  return (
    <motion.div className="showcase-scene" style={wipe ? { clipPath } : undefined}>
      <motion.div className="showcase-art" style={{ x, scale }}>
        <Image
          src={solution.image}
          alt=""
          fill
          sizes="(max-width: 1600px) 94vw, 1500px"
        />
      </motion.div>
      {next && <motion.div className="showcase-shade" style={{ opacity: shade }} />}
      {wipe && (
        <motion.div
          className="showcase-edge"
          style={{ x: edgeX, opacity: edgeOpacity }}
          aria-hidden="true"
        />
      )}
      {/* The image carries the same copy as baked-in pixels. */}
      <div className="sr-only">
        <h3>{showcase.title}</h3>
        <p>
          {showcase.subtitle} {showcase.body}
        </p>
      </div>
    </motion.div>
  );
}

function StepBar({ progress, span }: { progress: MotionValue<number>; span: Range }) {
  const scaleX = useTransform(progress, span, [0, 1]);
  return (
    <span className="showcase-step-bar" aria-hidden="true">
      <motion.span style={{ scaleX }} />
    </span>
  );
}

export function Showcase() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Shares the visitor's chosen order with the product descriptions below.
  const scenes = useOrderedProducts();

  // Entrance: from the section's top meeting the bottom of the screen until it pins.
  const { scrollYProgress: rawEnter } = useScroll({
    target: track,
    offset: ["start end", "start start"],
  });
  // The pinned sequence itself.
  const { scrollYProgress: raw } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  const enter = useSpring(rawEnter, smoothing);
  const progress = useSpring(raw, smoothing);
  // Unsmoothed, so it hands over to the page's own scrolling without a seam.
  const exitY = usePinExit(track, exitLength);

  const rotateX = useTransform(enter, [0, 1], [14, 0]);
  const frameScale = useTransform(enter, [0, 1], [0.86, 1]);
  const frameOpacity = useTransform(enter, [0, 0.6], [0.35, 1]);

  // Only re-render when the scene actually changes, never per scroll frame.
  useMotionValueEvent(progress, "change", (v) => {
    setActive(v < spans[1][0] ? 0 : v < spans[2][0] ? 1 : 2);
  });

  function goTo(index: number) {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + holds[index] * (el.offsetHeight - window.innerHeight) });
  }

  const current = scenes[active];

  return (
    <MotionConfig reducedMotion="user">
      <section id="showcase" className="showcase" aria-labelledby="showcase-title">
        <div className="container showcase-heading">
          <span className="eyebrow">Our platforms</span>
          <h2 id="showcase-title">
            Three platforms. <em>One connected story.</em>
          </h2>
        </div>

        {/* Desktop: a pinned stage that scroll drives through all three scenes. */}
        <div className="showcase-track" ref={track}>
          <div className="showcase-sticky">
            <motion.div className="showcase-column" style={{ y: exitY }}>
              <motion.div
                className="showcase-frame"
                style={{ rotateX, scale: frameScale, opacity: frameOpacity }}
              >
                {scenes.map((s, i) => (
                  // Keyed by slot too: a reorder remounts the scene so its
                  // scroll ranges are rebuilt rather than reused.
                  <Scene key={`${i}-${s.id}`} solution={s} index={i} progress={progress} />
                ))}
              </motion.div>
              <div className="showcase-bar">
                <ol className="showcase-steps">
                  {scenes.map((s, i) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        aria-current={active === i ? "step" : undefined}
                        onClick={() => goTo(i)}
                      >
                        <StepBar progress={progress} span={spans[i]} />
                        <span className="showcase-step-num">0{i + 1}</span>
                        {s.showcase.title}
                      </button>
                    </li>
                  ))}
                </ol>
                <ProductLink className="showcase-explore" id={current.id}>
                  Explore {current.product} <span aria-hidden="true">→</span>
                </ProductLink>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Small screens and reduced motion: readable copy beside cropped artwork. */}
        <div className="container showcase-stack">
          {scenes.map((s, i) => (
            <motion.article
              className="showcase-card"
              key={s.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="showcase-card-art"
                style={{ "--crop": s.showcase.crop } as React.CSSProperties}
              >
                <Image src={s.image} alt={s.alt} fill sizes="(max-width: 699px) 92vw, 44vw" />
              </div>
              <div className="showcase-card-copy">
                <span className="eyebrow">
                  0{i + 1} · {s.product}
                </span>
                <h3>{s.showcase.title}</h3>
                <p className="showcase-card-sub">{s.showcase.subtitle}</p>
                <p>{s.showcase.body}</p>
                <ProductLink className="showcase-explore" id={s.id}>
                  Explore {s.product} <span aria-hidden="true">→</span>
                </ProductLink>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
