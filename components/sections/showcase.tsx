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
import { ProductLink } from "@/components/product-selection";
import { orderedProducts, type Product } from "@/lib/product-order";

type Range = [number, number];

/*
 * Scroll timeline of the pinned sequence, in vh of the pinned distance.
 * Scene 1 is already in place when pinning starts; scenes 2 and 3 rise from below
 * as cards tilted back, standing up and growing to full screen. Each then holds
 * long enough to be read. Every movement is linear
 * in scroll, so the scenes travel at the same pace as the page. The last
 * `exitLength` vh ease the stage back into normal scrolling.
 */
const pinned = 500; // .showcase-track height minus one screen
const exitLength = 60;
const at = (vh: number) => vh / pinned;
// The card entrance gets a longer run than the sweep, so it unfolds unhurried.
const wipes: (Range | null)[] = [null, [at(72), at(160)], [at(232), at(347)]];
/** How each scene enters; varying it keeps the sequence from repeating. */
const from: ("right" | "card" | null)[] = [null, "card", "card"];
/** Where each scene sits fully settled; the scene buttons scroll here. */
const holds = [at(32), at(196), at(412)];
/** The part of the timeline each scene's progress bar fills over. */
const spans: Range[] = [
  [0, at(116)],
  [at(116), at(307)],
  [at(307), at(pinned - exitLength)],
];
/** Fixed order, unaffected by the product a visitor picks elsewhere on the page. */
const scenes = orderedProducts(null);

/** Evens out wheel notches and trackpad flicks without a noticeable lag. */
const smoothing = { stiffness: 120, damping: 30, mass: 0.5, restDelta: 0.0001 };

function Scene({
  solution,
  index,
  progress,
  enter,
}: {
  solution: Product;
  index: number;
  progress: MotionValue<number>;
  enter: MotionValue<number>;
}) {
  const wipe = wipes[index];
  const next = wipes[index + 1];
  const side = from[index];
  const card = side === "card";
  // A point part-way through the entrance, so parts of it can settle early.
  const within = (f: number) => (wipe ? wipe[0] + (wipe[1] - wipe[0]) * f : f);

  // Sweep: the scene is revealed over the previous one from the right.
  const reveal = useTransform(progress, wipe ?? [0, 1], wipe ? [100, 0] : [0, 0]);
  const clipPath = useMotionTemplate`inset(0 0 0 ${reveal}%)`;
  const edgeAt = useMotionTemplate`${reveal}%`;

  // Card: the scene rises from below the screen tilted back and washed out,
  // stands upright and regains its colour on the way, then grows to fill it.
  const cardY = useTransform(progress, [within(0), within(1)], ["100%", "0%"]);
  const tilt = useTransform(progress, [within(0), within(0.75)], [38, 0]);
  const grow = useTransform(progress, [within(0.2), within(1)], [0.76, 1]);
  const cardRadius = useTransform(progress, [within(0.7), within(1)], [28, 0]);
  const wash = useTransform(progress, [within(0), within(0.65)], [0.6, 0]);
  const edgeOpacity = useTransform(
    progress,
    wipe ? [wipe[0], wipe[0] + 0.02, wipe[1] - 0.02, wipe[1]] : [0, 1],
    wipe ? [0, 1, 1, 0] : [0, 0],
  );
  // The swept-in artwork trails the mask a little, so it settles rather than slides.
  const rise = useTransform(progress, wipe ?? [0, 1], wipe && !card ? [16, 0] : [0, 0]);

  // Outgoing: the scene sinks back, shrinking into a rounded card and dimming.
  const sink = useTransform(progress, next ?? [0, 1], next ? [1, 0.9] : [1, 1]);
  const radius = useTransform(progress, next ?? [0, 1], next ? [0, 28] : [0, 0]);
  const shade = useTransform(progress, next ?? [0, 1], next ? [0, 0.55] : [0, 0]);

  // The first scene also eases out of a slight zoom as the stage opens up.
  const zoom = useTransform(enter, [0, 1], index === 0 ? [1.12, 1] : [1, 1]);
  const trail = useMotionTemplate`${rise}%`;

  const { showcase } = solution;
  return (
    <motion.div
      className="showcase-scene"
      style={
        card
          ? {
              y: cardY,
              rotateX: tilt,
              scale: grow,
              borderRadius: cardRadius,
              transformPerspective: 1400,
              transformOrigin: "50% 100%",
            }
          : { clipPath: wipe ? clipPath : undefined, scale: sink, borderRadius: radius }
      }
    >
      {/* Fills the screen around the artwork when it has to be shown whole. */}
      <div className="showcase-backdrop">
        <Image src={solution.image} alt="" fill sizes="20vw" />
      </div>
      {/* Wide screens: the artwork's outermost columns, stretched into the strips beside it. */}
      <div className="showcase-sides">
        <div>
          <Image src={solution.image} alt="" fill sizes="20vw" />
        </div>
        <div>
          <Image src={solution.image} alt="" fill sizes="20vw" />
        </div>
      </div>
      <motion.div className="showcase-art" style={{ x: trail, scale: zoom }}>
        <Image
          className="showcase-image"
          src={solution.image}
          alt=""
          fill
          sizes="100vw"
          quality={90}
        />
      </motion.div>
      {next && <motion.div className="showcase-shade" style={{ opacity: shade }} />}
      {card && <motion.div className="showcase-wash" style={{ opacity: wash }} />}
      {wipe && !card && (
        <motion.div
          className="showcase-edge"
          style={{ x: edgeAt, opacity: edgeOpacity }}
          aria-hidden="true"
        />
      )}
      {/* The image carries the same copy as baked-in pixels. Where the artwork
          is shown small (portrait screens), the copy is shown beneath it too. */}
      <div className="showcase-caption">
        <span className="eyebrow">
          0{index + 1} · {solution.product}
        </span>
        <h3>{showcase.title}</h3>
        <p className="showcase-caption-sub">{showcase.subtitle}</p>
        <p>{showcase.body}</p>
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

  // The stage opens from an inset card to the full screen as it pins.
  const insetY = useTransform(enter, [0, 1], [7, 0]);
  const insetX = useTransform(enter, [0, 1], [9, 0]);
  const round = useTransform(enter, [0, 1], [28, 0]);
  const frameClip = useMotionTemplate`inset(${insetY}% ${insetX}% round ${round}px)`;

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

        {/* A full-screen pinned stage that scroll drives through all three scenes. */}
        <div className="showcase-track" ref={track}>
          <div className="showcase-sticky">
            <motion.div className="showcase-frame" style={{ clipPath: frameClip, y: exitY }}>
              {scenes.map((s, i) => (
                <Scene
                  key={s.id}
                  solution={s}
                  index={i}
                  progress={progress}
                  enter={enter}
                />
              ))}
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
                        <span className="showcase-step-title">{s.showcase.title}</span>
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

        {/* Reduced motion and very short screens: readable copy beside cropped artwork. */}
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
