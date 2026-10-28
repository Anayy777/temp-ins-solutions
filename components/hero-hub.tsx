"use client";
import { selectProduct, useProductSelection } from "@/components/product-selection";
import { solutions } from "@/lib/site";
import { useEffect, useState } from "react";

const hubOrder = ["adtech", "communication", "enterprise-ai"] as const;
const hubSolutions = hubOrder.map((id) => solutions.find((solution) => solution.id === id)!);

const reachLine = "M0 150 C40 140 60 118 100 122 S160 86 200 90 S262 52 300 56 S350 24 400 14";

export function HeroHub() {
  const { selected } = useProductSelection();
  const [revealed, setRevealed] = useState(false);
  const [impressions, setImpressions] = useState(2480000);
  useEffect(() => {
    const reveal = () => setRevealed(true);
    if (document.documentElement.dataset.intro === "skip") reveal();
    window.addEventListener("insight-intro-finished", reveal, { once: true });
    return () => window.removeEventListener("insight-intro-finished", reveal);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = setInterval(
      () => setImpressions((n) => n + 40 + Math.floor(Math.random() * 180)),
      900,
    );
    return () => clearInterval(tick);
  }, []);

  return (
    <div className={`ad-stage${revealed ? " is-revealed" : ""}`}>
      <div className="ad-rings" aria-hidden="true">
        <i /><i /><i />
      </div>

      <div className="ad-panel" aria-hidden="true">
        <div className="ad-panel-top">
          <span className="ad-live"><i /> Live campaign</span>
          <span className="ad-panel-tag">Reach · 7 days</span>
        </div>
        <div className="ad-impressions">
          <strong>{impressions.toLocaleString("en-IN")}</strong>
          <small>impressions served</small>
        </div>
        <svg className="ad-chart" viewBox="0 0 400 170" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ad-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c58bff" stopOpacity=".55" />
              <stop offset="1" stopColor="#8600ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ad-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8f5bff" />
              <stop offset="1" stopColor="#ff7ad9" />
            </linearGradient>
          </defs>
          {[40, 80, 120].map((y) => (
            <line key={y} x1="0" x2="400" y1={y} y2={y} className="ad-grid" />
          ))}
          <path d={`${reachLine} L400 170 L0 170 Z`} className="ad-area" fill="url(#ad-fill)" />
          <path d={reachLine} className="ad-line" stroke="url(#ad-stroke)" pathLength={1} />
          <circle cx="400" cy="14" r="5" className="ad-dot" />
        </svg>
        <div className="ad-kpis">
          <div><strong>4.9%</strong><small>CTR</small></div>
          <div><strong>3.8×</strong><small>ROAS</small></div>
          <div><strong>10+</strong><small>Countries</small></div>
        </div>
      </div>

      <div className="ad-float ad-float-video" aria-hidden="true">
        <span className="ad-play" />
        <div><strong>Video ad</strong><small>82% completion</small></div>
      </div>
      <div className="ad-float ad-float-banner" aria-hidden="true">
        <span className="ad-bars"><i /><i /><i /><i /></span>
        <div><strong>Display</strong><small>+24% reach</small></div>
      </div>
      <div className="ad-float ad-float-mobile" aria-hidden="true">
        <span className="ad-phone"><i /></span>
        <div><strong>Mobile</strong><small>Sponsored</small></div>
      </div>

      <nav className="ad-products" aria-label="Choose a product to explore first">
        {hubSolutions.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="ad-product"
            style={{ animationDelay: `${900 + i * 200}ms` }}
            aria-pressed={selected === s.id}
            onClick={() => selectProduct(s.id)}
          >
            <small>0{i + 1}</small>
            <strong>{s.pillar}</strong>
            <span>{s.product}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
