import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { ClientProjects } from "./components/ClientProjects";
import { CompanyProjects } from "./components/CompanyProjects";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { Skills } from "./components/Skills";
import { TechWall } from "./components/TechWall";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-[var(--color-bg)]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <ClientProjects />
        <CompanyProjects />
        <FeaturedProjects />
        <Skills />
        <TechWall />
        <Services />
        <Process />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
