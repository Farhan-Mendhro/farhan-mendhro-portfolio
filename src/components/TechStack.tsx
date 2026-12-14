import { techStackGroups } from '../data/portfolio';
import Section from './Section';

export default function TechStack() {
  return (
    <Section id="tech-stack" index="02" kicker="Tech stack" title="Tech Stack" aside="Tools & Platforms">
      <div className="grid gap-8">
        {techStackGroups.map((group) => (
          <section key={group.title} aria-labelledby={`stack-${group.title.toLowerCase().replaceAll(' ', '-')}`}>
            <header className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2">
              <h3 id={`stack-${group.title.toLowerCase().replaceAll(' ', '-')}`} className="font-display text-base">
                {group.title}
              </h3>
              <p className="font-mono text-[11px] text-muted">{group.description}</p>
            </header>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {group.items.map((tool) => (
                <li key={tool.name} className="tech-card card flex min-h-[112px] flex-col items-center justify-center gap-3 border border-line bg-surface p-4 text-center">
                  <img src={`/icons/${tool.icon}.svg`} alt={`${tool.name} logo`} width="36" height="36" loading="lazy" decoding="async" className="h-9 w-9 object-contain" />
                  <span className="font-mono text-xs font-medium leading-tight">{tool.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
