import { Nav, navSections } from "./components/Nav";
import { useSectionObserver } from "./hooks/useSectionObserver";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Publication } from "./sections/Publication";
import { Skills } from "./sections/Skills";

export const App = () => {
  const activeSection = useSectionObserver(navSections.map((section) => section.id));

  return (
    <div className="min-h-screen">
      <Nav activeSection={activeSection} />
      <main className="pt-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Publication />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
