import { useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import TechStack from './components/TechStack';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-canvas">Skip to content</a>
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main id="main">
        <Hero />
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 md:gap-10 md:px-6 md:py-14 lg:px-8">
          <About />
          <TechStack />
          <Certifications />
          <Projects />
        </div>
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
