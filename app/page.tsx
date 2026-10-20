import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Intro } from "@/components/intro";
import { ProductAction } from "@/components/product-action";
import { company, partners, solutions, statistics } from "@/lib/site";

function Circuit() {
  return (
    <svg
      className="circuit"
      viewBox="0 0 600 460"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1">
        <path d="M0 100h100l60 60h110M0 160h80l60 60h130M0 300h90l65-65h115M600 90H490l-60 60H330M600 180H470l-45 45H330M600 350H480l-65-65h-85M290 0v100m40-100v80l30 30M290 460V350l-20-20M360 460V350l30-30" />
        <path d="m300 120 86 50v100l-86 50-86-50V170zM300 145l65 38v75l-65 38-65-38v-75z" />
      </g>
      {[
        [100, 100],
        [80, 160],
        [90, 300],
        [490, 90],
        [470, 180],
        [480, 350],
        [290, 100],
        [360, 110],
        [270, 330],
        [390, 320],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="currentColor" />
      ))}
      <circle cx="300" cy="220" r="23" stroke="currentColor" />
      <path d="m291 221 7 7 13-17" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
export default function Home() {
  return (
    <>
      <Intro />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero">
          <div className="container">
            <div className="hero-topline">
              <span className="eyebrow">
                <i /> INSIGHT. CONNECTION. POSSIBILITY.
              </span>
              <span className="hero-note">
                Media · Communication · Technology
              </span>
            </div>
            <div className="hero-layout">
              <div className="hero-copy">
                <h1>
                  One hub.
                  <br />
                  Endless <em>possibilities.</em>
                </h1>
                <p>
                  Turn data into intelligence. Conversations into connections.
                  And your next ambition into impact.
                </p>
                <div className="actions">
                  <a className="button" href="#contact">
                    Start a conversation <span aria-hidden="true">↗</span>
                  </a>
                  <a className="button secondary" href="#solutions">
                    Explore our solutions <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <a className="about-link" href="#about">
                  Meet Insight Buzz <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-art">
                <Circuit />
                <div className="hero-art-label">
                  <span>CONNECTED THINKING</span>
                  <strong>
                    Built around
                    <br />
                    your next move.
                  </strong>
                </div>
                <span className="art-caption">AI + COMMUNICATION + ADTECH</span>
              </div>
            </div>
            <div className="hero-index">
              {solutions.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>
                  <span className="index-number">0{i + 1}</span>
                  <span>{s.category}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="section about-section">
          <div className="container about-layout">
            <div>
              <span className="eyebrow">ABOUT INSIGHT BUZZ</span>
              <h2>
                Insight is where
                <br />
                it all begins.
              </h2>
            </div>
            <div className="about-copy">
              <p className="large-copy">{company.about}</p>
              <p>
                From understanding your data to reaching your audience, we
                connect the thinking, channels and technology that move your
                business forward.
              </p>
              <a className="text-link" href="#why-ib">
                Discover our approach <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>
        <section id="why-ib" className="section why-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHY INSIGHT BUZZ</span>
                <h2>
                  Three strengths.
                  <br />
                  One connected perspective.
                </h2>
              </div>
              <p>
                Your business goals lead the way.
                <br />
                Our expertise brings the pieces together.
              </p>
            </div>
            <div className="pillar-grid">
              {solutions.map((s, i) => (
                <a className="pillar" href={`#${s.id}`} key={s.id}>
                  <span className="pillar-top">
                    <span>
                      0{i + 1} / {["INTELLIGENCE", "CONVERSATION", "REACH"][i]}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </span>
                  <h3>{s.category}</h3>
                  <p>{s.short}</p>
                  <span className="pillar-product">{s.product}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="partners-section" aria-labelledby="partners-title">
          <div className="container">
            <div className="partner-heading">
              <span className="eyebrow" id="partners-title">
                OUR PARTNERS
              </span>
              <span>Connections that broaden possibilities.</span>
            </div>
            <div className="partner-grid">
              {partners.map(([name, file]) => (
                <div className="partner-logo" key={file}>
                  <Image
                    src={`/partners/${file}.png`}
                    alt={name}
                    width={260}
                    height={110}
                    sizes="(max-width: 600px) 110px, 150px"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="solutions" className="section solutions-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT WE DO</span>
                <h2>
                  Purposeful technology.
                  <br />
                  <em>Practical possibilities.</em>
                </h2>
              </div>
              <p>
                Explore the expertise behind
                <br />
                your next step forward.
              </p>
            </div>
            {solutions.map((s, i) => (
              <article className="solution" id={s.id} key={s.id}>
                <div className="solution-heading">
                  <span className="solution-number">0{i + 1}</span>
                  <span className="eyebrow">{s.category}</span>
                  <span className="solution-product">{s.product}</span>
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
                      <span>
                        {i === 0 ? "IN DEVELOPMENT" : "BY INSIGHT BUZZ"}
                      </span>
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
        <section id="products" className="section products-section">
          <div className="container products-layout">
            <div>
              <span className="eyebrow">OUR PRODUCTS</span>
              <h2>
                Meet your next
                <br />
                business advantage.
              </h2>
              <p>
                Three focused products.
                <br />
                One vision for a more connected business.
              </p>
            </div>
            <div className="product-list">
              {solutions.map((s, i) => (
                <div className="product-row" key={s.id}>
                  <div>
                    <span className="product-kicker">
                      0{i + 1} / {s.category}
                    </span>
                    <h3>
                      {s.product}
                      {!s.href && (
                        <span className="status">In development</span>
                      )}
                    </h3>
                  </div>
                  <ProductAction name={s.product} href={s.href} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section contact-section">
          <div className="container contact-layout">
            <div>
              <span className="eyebrow">LET’S CONNECT</span>
              <h2>
                What’s your
                <br />
                <em>next possibility?</em>
              </h2>
              <p>
                Tell us what you have in mind.
                <br />
                Let’s find the right way forward, together.
              </p>
            </div>
            <div className="contact-details">
              <a href={`mailto:${company.email}`}>
                <span>WRITE TO US</span>
                <strong>{company.email}</strong>
                <b aria-hidden="true">↗</b>
              </a>
              <a href={`tel:${company.telephone}`}>
                <span>GIVE US A CALL</span>
                <strong>{company.phone}</strong>
                <b aria-hidden="true">↗</b>
              </a>
              <div>
                <span>FIND US IN</span>
                <strong>{company.locations}</strong>
              </div>
            </div>
          </div>
        </section>
        <section className="impact-section" aria-labelledby="impact-title">
          <div className="container">
            <div className="statistics">
              {statistics.map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="impact-cta">
              <span className="eyebrow">
                YOUR AMBITION. OUR NEXT CONVERSATION.
              </span>
              <h2 id="impact-title">
                Ready to take control
                <br />
                of your <em>advertising?</em>
              </h2>
              <p>
                Empower your brand, reach the right audience,
                <br className="desktop-break" /> and turn ambition into
                achievement.
              </p>
              <div className="actions">
                <a
                  className="button"
                  href={`mailto:${company.email}?subject=Let%E2%80%99s%20launch%20a%20campaign`}
                >
                  Launch your campaign today ↗
                </a>
                <a
                  className="button secondary"
                  href={`mailto:${company.email}?subject=Free%20demo%20request`}
                >
                  Book a free demo ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
