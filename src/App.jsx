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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-[12px] focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <NetworkBackground />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="outline-none">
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
