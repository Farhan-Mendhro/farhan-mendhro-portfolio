import { about } from '../data/portfolio';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" index="01" kicker="About me" title="About Me" aside="CLI & Labs">
      <p className="max-w-3xl text-base leading-relaxed sm:text-lg">{about}</p>
    </Section>
  );
}
