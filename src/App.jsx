import { Navbar } from "./components/layout/Navbar";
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
    <div className="min-h-screen bg-[#f4f8fb] text-[#34495e] antialiased selection:bg-[#1abc9c] selection:text-white">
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
      <ScrollToTop />
    </div>
  );
}

export default App;
