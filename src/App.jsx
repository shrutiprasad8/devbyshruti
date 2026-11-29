import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Education } from "./components/sections/Education";
import { CurrentlyLearning } from "./components/sections/CurrentlyLearning";
import { Contact } from "./components/sections/Contact";
import { ScrollToTop } from "./components/ui/ScrollToTop";

function App() {
  return (
    <div className="min-h-screen bg-[#FEFAF3] text-[#233921] antialiased selection:bg-[#B9D0B5] selection:text-[#233921]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <CurrentlyLearning />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
