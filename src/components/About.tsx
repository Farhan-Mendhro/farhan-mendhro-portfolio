import { about } from '../data/portfolio';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" index="01" kicker="About me" title="About Me" aside="CLI & Labs">
      <div className="max-w-3xl space-y-4 text-base leading-relaxed sm:text-lg">
        {about.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
