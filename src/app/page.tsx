import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <Header />
      {/* z-10 + fundo opaco: o main passa por cima do footer sticky (efeito cortina). */}
      <main id="conteudo" tabIndex={-1} className="relative z-10 bg-ink-900 outline-none">
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Services />
        <Experience />
        <Education />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <JsonLd data={homeJsonLd()} />
    </>
  );
}
