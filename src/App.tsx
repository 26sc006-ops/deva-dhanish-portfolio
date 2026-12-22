import { AnimatedGrid } from '@/components/shared';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Activities from '@/components/Activities';
import Contact from '@/components/Contact';
import { Footer, BackToTop } from '@/components/Footer';

function App() {
  return (
    <div className="relative min-h-screen">
      <AnimatedGrid />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certificates />
        <Activities />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
