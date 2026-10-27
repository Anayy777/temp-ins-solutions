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
      <span className="hub-core" aria-hidden="true">
        Insight Buzz
      </span>
      {hubSolutions.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className="hub-node"
          aria-pressed={selected === s.id}
          onClick={() => selectProduct(s.id)}
        >
          <small>0{i + 1}</small>
          <strong>{s.pillar}</strong>
          <span>{s.product}</span>
        </button>
      ))}
    </nav>
  );
}
