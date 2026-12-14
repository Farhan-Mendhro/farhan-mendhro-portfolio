import { profile } from '../data/portfolio';
import SecureCloud from './SecureCloud';

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-[1fr_auto] lg:px-8 lg:py-24">
        <div className="flex flex-col gap-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">•</span> {profile.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.35rem,6vw,4.5rem)] font-normal leading-[1.05]">
            <span className="block">DevSecOps</span>{" "}
            <span className="block">Engineer</span>
          </h1>
          <p className="font-display text-lg uppercase text-accent sm:text-2xl">
            {profile.tagline}
            <span className="cursor" aria-hidden="true">_</span>
          </p>
          <p className="max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">{profile.summary}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-solid">View Projects</a>
            <a href="#about" className="btn">Learn More</a>
          </div>
        </div>
        <SecureCloud />
      </div>
    </section>
  );
}
