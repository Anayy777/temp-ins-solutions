"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ProductAction } from "@/components/product-action";
import {
  selectProduct,
  useOrderedProducts,
  useProductSelection,
} from "@/components/product-selection";
import { isProductId, type Product } from "@/lib/product-order";

type Range = [number, number];

/*
 * Scroll timeline of the pinned columns, as fractions of the pinned distance.
 * Like a staircase, each column starts rising while the one before it settles,
 * and stays in place once it arrives. The last stretch holds all three.
 */
const entrances: Range[] = [
  [0, 0.3],
  [0.27, 0.57],
  [0.54, 0.84],
];

function Brief({
  product,
  index,
  progress,
  active,
}: {
  product: Product;
  index: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const [from, to] = entrances[index];
  const y = useTransform(progress, [from, to], ["68vh", "0vh"]);
  // A function rather than ranges: Motion hands range-based opacity to the
  // browser's scroll timeline, which ignores this section's scroll offsets.
  const fadeEnd = from + (to - from) * 0.45;
  const opacity = useTransform(progress, (v) =>
    Math.min(1, Math.max(0, (v - from) / (fadeEnd - from))),
  );
  const line = useTransform(progress, [from, to], [0, 1]);

  return (
    <li className="brief" data-active={active || undefined}>
      <motion.span className="brief-line" style={{ scaleY: line }} aria-hidden="true" />
      <motion.div className="brief-body" style={{ y, opacity }}>
        <BriefContent product={product} index={index} />
      </motion.div>
    </li>
  );
}

function BriefContent({ product, index }: { product: Product; index: number }) {
  return (
    <>
      <div className="brief-top">
        <div className="brief-thumb" aria-hidden="true">
          <Image src={product.image} alt="" fill sizes="64px" />
        </div>
        <span className="status" data-live={product.href ? "" : undefined}>
          {product.status}
        </span>
      </div>
      <span className="brief-label">
        <span className="brief-num">0{index + 1}</span> {product.category}
      </span>
      <h3>
        <span className="brief-product">{product.product}</span>
        {product.headline}
      </h3>
      <p>{product.description}</p>
      <ul className="offerings" aria-label={`${product.product} offerings`}>
        {product.offerings.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
      <ProductAction name={product.product} href={product.href} />
    </>
  );
}

export function ProductBriefs() {
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { request } = useProductSelection();
  const products = useOrderedProducts();

  const { scrollYProgress: progress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  // A column leads once it is halfway up. Only re-render when that changes,
  // never per scroll frame.
  useMotionValueEvent(progress, "change", (v) => {
    setActive(Math.max(0, entrances.findLastIndex(([from, to]) => v >= (from + to) / 2)));
  });

  // Links shared as /#adtech etc. pick that product on arrival.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (isProductId(id)) selectProduct(id);
  }, []);

  // After a pick (and the reorder it causes), restart the sequence from the
  // first column's entrance.
  useEffect(() => {
    if (!request) return;
    const el = track.current;
    const grid = el?.querySelector(".briefs-grid");
    const pinned = el && grid && getComputedStyle(grid).display !== "none";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!pinned) {
      section.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      return;
    }
    const start = el.getBoundingClientRect().top + window.scrollY;
    const settled = start + entrances[0][1] * (el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: start, behavior: "instant" });
    // Glide through the entrance with native scrolling, so scroll stays the
    // single source of truth; any input from the visitor takes over at once.
    const glide = animate(start, settled, {
      duration: 1.4,
      ease: [0.45, 0, 0.25, 1],
      onUpdate: (top) => window.scrollTo({ top, behavior: "instant" }),
    });
    const stop = () => glide.stop();
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    return () => {
      stop();
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [request]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="solutions" className="briefs" aria-labelledby="briefs-title" ref={section}>
        {/* Desktop: the heading and column rules stay put while each column rises. */}
        <div className="briefs-track" ref={track}>
          <div className="briefs-sticky">
            <div className="container briefs-heading">
              <span className="eyebrow">What we do</span>
              <h2 id="briefs-title">
                Purposeful technology. <em>Practical possibilities.</em>
              </h2>
            </div>
            <ol className="container briefs-grid">
              {products.map((p, i) => (
                // Keyed by slot too: a reorder remounts the column so its
                // scroll ranges are rebuilt rather than reused.
                <Brief
                  key={`${i}-${p.id}`}
                  product={p}
                  index={i}
                  progress={progress}
                  active={active === i}
                />
              ))}
            </ol>
          </div>
        </div>

        {/* Small screens and reduced motion: the same order as readable cards. */}
        <div className="container briefs-stack">
          <ol>
            {products.map((p, i) => (
              <motion.li
                className="brief brief-card"
                // Includes the pick, so a new choice replays every entrance.
                key={`${request}-${p.id}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <BriefContent product={p} index={i} />
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
