import { HeroHub } from "@/components/hero-hub";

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
              Adtech, communication and enterprise AI, <em>connected.</em>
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
              <a className="button secondary" href="#showcase">
                Explore our solutions <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <HeroHub />
          </div>
        </div>
      </div>
    </section>
  );
}
