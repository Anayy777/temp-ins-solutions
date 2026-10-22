import { Intro } from "@/components/intro";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/sections/hero";
import { Showcase } from "@/components/sections/showcase";
import { About } from "@/components/sections/about";
import { Why } from "@/components/sections/why";
import { Partners } from "@/components/sections/partners";
import { Solutions } from "@/components/sections/solutions";
import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Impact } from "@/components/sections/impact";

export default function Home() {
  return (
    <>
      <Intro />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Showcase />
        <About />
        <Why />
        <Solutions />
        <CaseStudies />
        <Partners />
        <Contact />
        <Impact />
      </main>
      <Footer />
    </>
  );
}
