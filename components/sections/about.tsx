import { ProductLink } from "@/components/product-selection";
import { Reveal } from "@/components/reveal";
import { orderedProducts } from "@/lib/product-order";
import { company } from "@/lib/site";

/** Media, Communication, Technology: the order the About copy names them in. */
const disciplines = orderedProducts(null);

export function About() {
  return (
    <section id="about" className="section about-section" data-pause-offscreen>
      <div className="about-glow" aria-hidden="true" />
      <div className="container">
        <div className="about-layout">
          <Reveal className="about-intro">
            <span className="eyebrow">About Insight Buzz</span>
            <h2>
              Insight is where <em>it all begins.</em>
            </h2>
          </Reveal>
          <Reveal className="about-copy" delay={0.15}>
            <p className="large-copy">{company.about}</p>
            <p>
              From understanding your data to reaching your audience, we connect
              the thinking, channels and technology that move your business
              forward.
            </p>
          </Reveal>
          {/* Under the heading on wide screens; after the disciplines on phones. */}
          <Reveal className="about-foot" delay={0.3}>
            <span className="about-place">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {company.locations}
            </span>
            <a className="text-link" href="#why-us">
              Why teams work with us <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
          <div className="about-disciplines">
            <Reveal from="line" className="about-rule" duration={1.2} delay={0.2} />
            <ol>
              {disciplines.map((d, i) => (
                <Reveal as="li" key={d.id} className="about-discipline" delay={0.3 + i * 0.15}>
                  <span className="about-discipline-num">0{i + 1}</span>
                  <h3>{d.discipline}</h3>
                  <p>{d.short}</p>
                  <ProductLink id={d.id} className="about-discipline-link">
                    {d.product} <span aria-hidden="true">→</span>
                  </ProductLink>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
