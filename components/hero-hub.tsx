"use client";
import Image from "next/image";
import { selectProduct, useProductSelection } from "@/components/product-selection";
import { solutions } from "@/lib/site";
import { useEffect, useRef, useState } from "react";

const hubOrder = ["adtech", "communication", "enterprise-ai"] as const;
const hubSolutions = hubOrder.map((id) => solutions.find((solution) => solution.id === id)!);


export function HeroHub() {
  const { selected } = useProductSelection();
  const [revealed, setRevealed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reveal = () => setRevealed(true);
    if (document.documentElement.dataset.intro === "skip") reveal();
    window.addEventListener("insight-intro-finished", reveal, { once: true });
    return () => window.removeEventListener("insight-intro-finished", reveal);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    document.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={stage} className={`gx${revealed ? " is-revealed" : ""}`}>
      <span className="gx-layer gx-lens-small" style={{ "--depth": 34 } as React.CSSProperties} aria-hidden="true">
        <i />
      </span>
      <span className="gx-layer gx-ring" style={{ "--depth": 12 } as React.CSSProperties} aria-hidden="true">
        <i />
      </span>

      <svg className="gx-links" viewBox="0 0 600 640" preserveAspectRatio="none" aria-hidden="true">
        {["M150 330 C260 250 300 140 360 110", "M150 330 C260 320 320 330 390 320", "M150 330 C230 420 260 500 320 520"].map(
          (d) => (
            <g key={d}>
              <path d={d} className="gx-link" />
              <circle r="4" className="gx-spark">
                <animateMotion path={d} dur="3.2s" repeatCount="indefinite" />
              </circle>
            </g>
          ),
        )}
      </svg>

      <div className="gx-layer gx-core" style={{ "--depth": 16 } as React.CSSProperties} aria-hidden="true">
        <div className="gx-core-float">
          <span className="gx-core-spin" />
          <span className="gx-core-glass">
            <Image src="/media/logo-dark.png" alt="" width={1086} height={309} className="gx-logo" />
          </span>
          <span className="gx-core-orbit"><i /></span>
        </div>
      </div>

      <span className="gx-layer gx-orb" style={{ "--depth": 46 } as React.CSSProperties} aria-hidden="true" />

      <nav className="gx-cards" aria-label="Choose a product to explore first">
        {hubSolutions.map((s, i) => (
          <div
            key={s.id}
            className={`gx-layer gx-card gx-card-${i + 1}`}
            style={{ "--depth": 22 + i * 8 } as React.CSSProperties}
          >
            <div className="gx-card-float">
              <button
                type="button"
                className="gx-slab"
                aria-pressed={selected === s.id}
                onClick={() => selectProduct(s.id)}
              >
                <span className="gx-slab-top">
                  <small>0{i + 1}</small>
                  <em>{s.pillar}</em>
                </span>
                <strong>{s.product}</strong>
                <span className="gx-slab-line">{s.short}</span>
                <span className="gx-slab-go" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
