import { Intro } from "@/components/intro";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroGlow } from "@/components/hero-glow";
import { PauseOffscreen } from "@/components/pause-offscreen";
import { Hero } from "@/components/sections/hero";
import { Showcase } from "@/components/sections/showcase";
import { ProductBriefs } from "@/components/sections/product-briefs";
import { About } from "@/components/sections/about";
import { Why } from "@/components/sections/why";
import { Partners } from "@/components/sections/partners";
import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Impact } from "@/components/sections/impact";
import { ServiceMotion } from "@/components/sections/service-motion";

export default function Home() {
  return (
    <>
      <Intro />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <div className="hero-shell" data-pause-offscreen>
          <HeroGlow />
          <Hero />
          <ServiceMotion />
        </div>
        <Showcase />
        <ProductBriefs />
        <About />
        <Why />
        <CaseStudies />
        <Partners />
        <Contact />
        <Impact />
      </main>
      <Footer />
      <PauseOffscreen />
    </>
  );
}
