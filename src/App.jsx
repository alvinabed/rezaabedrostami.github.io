import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/AnimatedBackground";
import InteractiveEffects from "./components/InteractiveEffects";
import InteractiveTerminal from "./components/InteractiveTerminal";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Research from "./sections/Research";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

import "./styles/premium.css";
import "./styles/animated-background.css";
import "./styles/interactive-effects.css";
import "./styles/terminal.css";

import "./styles/video-showcase.css";
import "./styles/figma-showcase.css";

function App() {
  return (
    <>
      <AnimatedBackground />

      <InteractiveEffects />

      <InteractiveTerminal />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;