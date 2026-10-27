"use client";
import { selectProduct, useProductSelection } from "@/components/product-selection";
import { solutions } from "@/lib/site";
import { useEffect, useState } from "react";

const hubOrder = ["adtech", "communication", "enterprise-ai"] as const;
const hubSolutions = hubOrder.map((id) => solutions.find((solution) => solution.id === id)!);

export function HeroHub() {
  const { selected } = useProductSelection();
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const reveal = () => setRevealed(true);
    if (document.documentElement.dataset.intro === "skip") reveal();
    window.addEventListener("insight-intro-finished", reveal, { once: true });
    return () => window.removeEventListener("insight-intro-finished", reveal);
  }, []);
  return (
    <nav className={`hub${revealed ? " is-revealed" : ""}`} aria-label="Choose a product to explore first">
      <div className="hub-orbit" aria-hidden="true">
        <svg viewBox="0 0 500 440" preserveAspectRatio="none">
          <path className="hub-orbit-path" d="M250 62 L83 345 L417 345 Z" />
          {[
            ["/partners/dark/meta-2.png", "0s"],
            ["/partners/bis-3.png", "-2.4s"],
            ["/partners/irctc-3.png", "-4.8s"],
            ["/partners/railtel-4.png", "-7.2s"],
            ["/partners/jio-2.png", "-9.6s"],
          ].map(([src, delay]) => (
            <g key={src} className={`hub-traveler${src.includes("meta") ? " hub-traveler-meta" : ""}`}>
              <rect x="-22" y="-14" width="44" height="28" rx="9" />
              <image href={src} x="-17" y="-10" width="34" height="20" preserveAspectRatio="xMidYMid meet" />
              <animateMotion path="M250 62 L83 345 L417 345 Z" dur="12s" begin={delay} repeatCount="indefinite" />
            </g>
          ))}
        </svg>
      </div>
      <span className="hub-core" aria-hidden="true">
        <strong>Insight Buzz</strong>
        <small>One connected platform</small>
      </span>
      {hubSolutions.map((s, i) => (
        <button key={s.id} type="button" className={`hub-node hub-node-${i + 1}`}
          aria-pressed={selected === s.id} onClick={() => selectProduct(s.id)}>
          <small>0{i + 1}</small><strong>{s.pillar}</strong><span>{s.product}</span>
        </button>
      ))}
    </nav>
  );
}
