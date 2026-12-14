import { awsEducate, links, plannedCertifications } from '../data/portfolio';
import ActionLink from './ActionLink';
import Section from './Section';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Certifications() {
  const total = awsEducate.badges.length;
  return (
    <Section id="certifications" index="03" kicker="Certifications & badges" title="Certifications & Badges" aside="Earned & Planned">
      <div className="grid gap-6">
        {/* EARNED */}
        <article aria-labelledby="earned-heading" className="border border-ink p-5 sm:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <div className="flex items-center gap-4">
              <img src="/icons/aws.svg" alt="Amazon Web Services" width="44" height="44" className="h-11 w-11 object-contain" />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{awsEducate.program} · Earned</p>
                <h3 id="earned-heading" className="font-display text-lg uppercase sm:text-xl">{awsEducate.title}</h3>
              </div>
            </div>
            <span className="border border-line bg-canvas px-2.5 py-1 font-mono text-xs">{total} badges</span>
          </header>
          <ul className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {awsEducate.badges.map((b, i) => (
              <li key={b} className="card flex min-h-[132px] flex-col justify-between border border-line bg-canvas p-4">
                <div className="flex items-center justify-between">
                  <img src="/icons/aws.svg" alt="" width="28" height="28" loading="lazy" decoding="async" className="h-7 w-7 object-contain" />
                  <span className="font-mono text-xs text-muted">{pad(i + 1)} / {pad(total)}</span>
                </div>
                <div>
                  <p className="font-display text-sm leading-snug">{b}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-accent">AWS Educate badge</p>
                </div>
              </li>
            ))}
          </ul>
          <ActionLink href={links.credly} className="btn w-full">View on Credly ↗</ActionLink>
        </article>

        {/* PLANNED */}
        <article aria-labelledby="planned-heading" className="border border-dashed border-muted bg-canvas p-5 sm:p-8">
          <header className="mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Certification roadmap · Planned, not yet earned</p>
            <h3 id="planned-heading" className="font-display text-lg uppercase sm:text-xl">Upcoming Certifications</h3>
          </header>
          <ul className="mb-6 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {plannedCertifications.map((c) => (
              <li key={c.name} className="card flex items-center gap-3 border border-line bg-surface p-3.5 font-mono text-xs">
                <img src={`/icons/${c.icon}.svg`} alt="" width="28" height="28" loading="lazy" decoding="async" className="h-7 w-7 shrink-0 object-contain" />
                <span>{c.name}</span>
              </li>
            ))}
          </ul>
          <ActionLink href={links.credly} className="btn w-full">Check Credly Profile ↗</ActionLink>
        </article>
      </div>
    </Section>
  );
}
