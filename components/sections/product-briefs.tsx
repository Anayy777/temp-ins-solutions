"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "motion/react";
import { usePinExit } from "@/components/pin-exit";
import { ProductAction } from "@/components/product-action";
import {
  selectProduct,
  useOrderedProducts,
  useProductSelection,
} from "@/components/product-selection";
import { isProductId, type Product } from "@/lib/product-order";

/*
 * The section pins like the image showcase above it. While pinned, the columns
 * rise on their own like a staircase (seconds), so they never stall when the
 * visitor stops scrolling. Scrolling faster than that brings each column in
 * by its point in the pinned distance at the latest, so nothing is skipped.
 */
const rise = 1.6;
const stagger = 1.1;
const ease = [0.22, 1, 0.36, 1] as const;
const forceAt = [0, 0.3, 0.6];
/** The last vh of the pin that ease the columns back into normal scrolling. */
const exitLength = 60;

const body: Variants = {
  hidden: { y: 140, opacity: 0, transition: { duration: 0 } },
  shown: { y: 0, opacity: 1, transition: { duration: rise, ease } },
};
const line: Variants = {
  hidden: { scaleY: 0, transition: { duration: 0 } },
  shown: { scaleY: 1, transition: { duration: rise, ease } },
};

function Brief({
  product,
  index,
  visible,
  active,
}: {
  product: Product;
  index: number;
  visible: boolean;
  active: boolean;
}) {
  return (
    <motion.li
      className="brief"
      data-active={active || undefined}
      initial="hidden"
      animate={visible ? "shown" : "hidden"}
    >
      <motion.span className="brief-line" variants={line} aria-hidden="true" />
      <motion.div className="brief-body" variants={body}>
        <BriefContent product={product} index={index} />
      </motion.div>
    </motion.li>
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
  const grid = useRef<HTMLOListElement>(null);
  const section = useRef<HTMLElement>(null);
  /** How many columns have started rising. */
  const [shown, setShown] = useState(0);
  const [settled, setSettled] = useState(false);
  const { request } = useProductSelection();
  const products = useOrderedProducts();
  const reveal = (count: number) => setShown((s) => Math.max(s, count));

  // 0 while the columns are still below the screen. Start once they are
  // properly on screen; reset only when the visitor goes back above them, so
  // coming down again replays the entrance.
  const { scrollYProgress: reached } = useScroll({
    target: grid,
    offset: ["start end", "start start"],
  });
  useMotionValueEvent(reached, "change", (v) => {
    if (v > 0.25) reveal(1);
    else if (v === 0) {
      setShown(0);
      setSettled(false);
    }
  });

  // The pinned distance.
  const { scrollYProgress: progress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(progress, "change", (v) => {
    reveal(forceAt.filter((at) => v > at).length);
  });

  // Each column brings in the next one after the stagger; once all have
  // landed, the highlight returns to the leading (chosen) product.
  useEffect(() => {
    if (shown === 0) return;
    const timer =
      shown < products.length
        ? setTimeout(() => reveal(shown + 1), stagger * 1000)
        : setTimeout(() => setSettled(true), (rise + 0.4) * 1000);
    return () => clearTimeout(timer);
  }, [shown, products.length]);

  // Links shared as /#adtech etc. pick that product on arrival.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (isProductId(id)) selectProduct(id);
  }, []);

  // After a pick, bring the visitor to the start of the descriptions. The
  // columns remount in the new order (see their keys) and rise from the start.
  useEffect(() => {
    if (!request) return;
    const el = track.current;
    const pinned = grid.current && getComputedStyle(grid.current).display !== "none";
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !pinned) {
      section.current?.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
      return;
    }
    // Jump rather than glide past the long image showcase above.
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    setShown(1);
    setSettled(false);
  }, [request]);

  const exitY = usePinExit(track, exitLength);
  const active = settled ? 0 : shown - 1;

  return (
    <MotionConfig reducedMotion="user">
      <section id="solutions" className="briefs" aria-labelledby="briefs-title" ref={section}>
        {/* Desktop: the heading and column rules stay put while each column rises. */}
        <div className="briefs-track" ref={track}>
          <div className="briefs-sticky">
            <motion.div className="container briefs-heading" style={{ y: exitY }}>
              <span className="eyebrow">What we do</span>
              <h2 id="briefs-title">
                Purposeful technology. <em>Practical possibilities.</em>
              </h2>
            </motion.div>
            <motion.ol className="container briefs-grid" ref={grid} style={{ y: exitY }}>
              {products.map((p, i) => (
                // Keyed by the pick too, so a new choice replays every entrance.
                <Brief
                  key={`${request}-${i}-${p.id}`}
                  product={p}
                  index={i}
                  visible={i < shown}
                  active={active === i}
                />
              ))}
            </motion.ol>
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
