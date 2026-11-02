import { caseStudies } from "@/lib/site";

export function CaseStudies() {
  if (!caseStudies.length) return null;
  return (
    <section id="work" className="section why-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Results we’ve delivered.</h2>
          </div>
        </div>
        <div className="pillar-grid">
          {caseStudies.map((c) => (
            <article className="pillar" key={c.title}>
              <span className="pillar-top">{c.client}</span>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
              {c.href && (
                <a className="text-link" href={c.href}>
                  Read more <span aria-hidden="true">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
