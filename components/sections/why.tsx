import { differentiators } from "@/lib/site";

export function Why() {
  return (
    <section id="why-us" className="section why-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Why Insight Buzz</span>
            <h2>Three strengths. One connected perspective.</h2>
          </div>
          <p>Your business goals lead the way. Our expertise brings the pieces together.</p>
        </div>
        <ol className="pillar-grid">
          {differentiators.map((d, i) => (
            <li className="pillar" key={d.title}>
              <span className="pillar-top">0{i + 1}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
