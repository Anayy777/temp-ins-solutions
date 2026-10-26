"use client";
import { selectProduct, useProductSelection } from "@/components/product-selection";
import { solutions } from "@/lib/site";

const hubOrder = ["adtech", "enterprise-ai", "communication"] as const;
const hubSolutions = hubOrder.map((id) => solutions.find((solution) => solution.id === id)!);

export function HeroHub() {
  const { selected } = useProductSelection();
  return (
    <nav className="hub" aria-label="Choose a product to explore first">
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
