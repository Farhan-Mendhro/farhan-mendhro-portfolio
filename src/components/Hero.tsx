import { profile } from '../data/portfolio';
import SecureCloud from './SecureCloud';

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="border-b border-line">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl content-center items-center justify-items-center gap-4 px-4 py-5 sm:px-6 md:min-h-0 md:content-normal md:grid-cols-[1fr_auto] md:justify-items-start md:gap-10 md:py-20 lg:px-8 lg:py-24">
        <div className="flex min-w-0 w-full flex-col items-center gap-3 text-center md:items-start md:gap-5 md:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">•</span> {profile.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(1.7rem,8.5vw,2.75rem)] font-normal leading-[1.05] md:text-[clamp(2.35rem,6vw,4.5rem)]">
            <span className="block">DevSecOps</span>{" "}
            <span className="block">Engineer</span>
          </h1>
          <p className="font-display text-lg uppercase text-accent sm:text-2xl">
            {profile.tagline}
            <span className="cursor" aria-hidden="true">_</span>
          </p>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg md:mx-0">{profile.summary}</p>
          <div className="mt-1 flex w-full flex-col gap-2.5 md:mt-2 md:w-auto md:flex-row md:flex-wrap md:gap-3">
            <a href="#projects" className="btn btn-solid w-full md:w-auto">View Projects</a>
            <a href="#about" className="btn w-full md:w-auto">Learn More</a>
          </div>
        </div>
        <div className="order-first flex w-full max-w-full justify-center md:order-last md:w-auto">
          <SecureCloud />
        </div>
      </div>
    </section>
  );
}
