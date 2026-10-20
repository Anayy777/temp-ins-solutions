import Image from "next/image";
import { ProductAction } from "@/components/product-action";
import { solutions } from "@/lib/site";

export function Solutions() {
  return (
    <section id="solutions" className="section solutions-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">What we do</span>
            <h2>
              Purposeful technology. <em>Practical possibilities.</em>
            </h2>
          </div>
          <p>Explore the expertise and products behind your next step forward.</p>
        </div>
        {solutions.map((s, i) => (
          <article className="solution" id={s.id} key={s.id}>
            <div className="solution-heading">
              <span className="solution-number">0{i + 1}</span>
              <span className="eyebrow">{s.category}</span>
              <span className="status" data-live={s.href ? "" : undefined}>
                {s.status}
              </span>
            </div>
            <div className={`solution-layout ${i === 1 ? "reversed" : ""}`}>
              <div className="solution-visual">
                <Image
                  src={s.image}
                  alt={s.alt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 900px) 100vw, 52vw"
                />
                <div className="image-caption">
                  <span>{s.product}</span>
                  <span>{s.pillar}</span>
                </div>
              </div>
              <div className="solution-copy">
                <h3>{s.headline}</h3>
                <p>{s.description}</p>
                <ul className="offerings">
                  {s.offerings.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <ProductAction name={s.product} href={s.href} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
