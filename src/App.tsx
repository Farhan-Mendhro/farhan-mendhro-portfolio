import About from './components/About';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import TechStack from './components/TechStack';

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-canvas">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-14 lg:px-8">
          <About />
          <TechStack />
          <Certifications />
          <Projects />
        </div>
      </main>
      <Footer />
    </>
  );
}
