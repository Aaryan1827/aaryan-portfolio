import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NetworkBackground } from './components/NetworkBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { LenisProvider } from './hooks/useLenis';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  return (
    <LenisProvider>
      <div className="relative z-0 min-h-screen isolate text-text-primary">
        <ScrollProgress />
        <NetworkBackground />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
