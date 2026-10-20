import { company } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-layout">
        <div>
          <span className="eyebrow">About Insight Buzz</span>
          <h2>Insight is where it all begins.</h2>
        </div>
        <div className="about-copy">
          <p className="large-copy">{company.about}</p>
          <p>
            From understanding your data to reaching your audience, we connect
            the thinking, channels and technology that move your business
            forward.
          </p>
          <a className="text-link" href="#why-us">
            Why teams work with us <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
