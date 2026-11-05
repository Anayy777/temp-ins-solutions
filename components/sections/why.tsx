import { Reveal } from "@/components/reveal";
import { differentiators } from "@/lib/site";

type Icon = (typeof differentiators)[number]["icon"];

/** Line icons drawn in the current text colour. */
const icons: Record<Icon, React.ReactNode> = {
  // Three stacked layers: three disciplines in one team.
  layers: (
    <>
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  // A cube: products we build.
  build: (
    <>
      <path d="M12 2.8 20 7.3v9.4l-8 4.5-8-4.5V7.3l8-4.5z" />
      <path d="M4 7.3 12 12l8-4.7M12 12v9.2" />
    </>
  ),
  // A target: goals first.
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" />
    </>
  ),
};

export function Why() {
  return (
    <section id="why-us" className="section why-section" data-pause-offscreen>
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow">Why Insight Buzz</span>
            <h2>
              Three strengths. <em>One connected perspective.</em>
            </h2>
          </div>
          <p>Your business goals lead the way. Our expertise brings the pieces together.</p>
        </Reveal>

        {/* The "connected" line: it draws across and lights a node over each card. */}
        <div className="why-connector" aria-hidden="true">
          <Reveal from="line" className="why-connector-line" duration={1.4} delay={0.2} />
          {differentiators.map((d, i) => (
            <span className="why-node-slot" key={d.title}>
              <Reveal as="span" from="pop" className="why-node" duration={0.5} delay={0.35 + i * 0.4} />
            </span>
          ))}
        </div>

        <ol className="why-grid">
          {differentiators.map((d, i) => (
            <Reveal as="li" className="why-card" key={d.title} delay={0.3 + i * 0.15}>
              {/* Hover motion sits on the inner box; the entrance owns the outer transform. */}
              <div className="why-card-inner">
                <div className="why-card-top">
                  <span className="why-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {icons[d.icon]}
                    </svg>
                  </span>
                  <span className="why-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
