import { company, statistics } from "@/lib/site";

export function Impact() {
  return (
    <section className="impact-section" aria-labelledby="impact-title">
      <div className="container">
        <dl className="statistics">
          {statistics.map(([value, label]) => (
            <div key={label}>
              <dd>{value}</dd>
              <dt>{label}</dt>
            </div>
          ))}
        </dl>
        <p className="stats-note">Company-reported figures.</p>
        <div className="impact-cta">
          <span className="eyebrow">Your ambition. Our next conversation.</span>
          <h2 id="impact-title">
            Ready to connect your data, conversations and <em>campaigns?</em>
          </h2>
          <p>
            Tell us your goals and we’ll show you where AI, communication and
            adtech can move them forward.
          </p>
          <div className="actions">
            <a className="button" href="#contact">
              Start a conversation <span aria-hidden="true">→</span>
            </a>
            <a
              className="button secondary"
              href={`mailto:${company.email}?subject=Enquiry%20from%20website`}
            >
              Email us <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
