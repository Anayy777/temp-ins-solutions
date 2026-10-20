import { IntroDialog } from "@/components/intro-dialog";
import { solutions } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-topline">
          <span className="eyebrow">
            <i /> Insight. Connection. Possibility.
          </span>
          <span className="hero-note">Media · Communication · Technology</span>
        </div>
        <div className="hero-layout">
          <div className="hero-copy">
            <h1>
              Enterprise AI, communication and adtech, <em>connected.</em>
            </h1>
            <p>
              Insight Buzz helps organizations turn data into intelligence,
              conversations into connections, and campaigns into measurable
              reach, with one team and three focused platforms.
            </p>
            <div className="actions">
              <a className="button" href="#contact">
                Start a conversation <span aria-hidden="true">→</span>
              </a>
              <a className="button secondary" href="#solutions">
                Explore our solutions <span aria-hidden="true">↓</span>
              </a>
            </div>
            <IntroDialog />
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="hub">
              <span className="hub-core">Insight Buzz</span>
              {solutions.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} tabIndex={-1} className="hub-node">
                  <small>0{i + 1}</small>
                  <strong>{s.pillar}</strong>
                  <span>{s.product}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
