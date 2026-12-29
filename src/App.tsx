import { MotionConfig } from 'framer-motion';
import { MeshBackground } from './components/MeshBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingDock } from './components/FloatingDock';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full text-[#F4F5F6]">
        <MeshBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <FloatingDock />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
