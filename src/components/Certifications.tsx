import { awsEducate, links, plannedCertifications } from '../data/portfolio';
import ActionLink from './ActionLink';
import Section from './Section';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Certifications() {
  const total = awsEducate.badges.length;
  return (
    <Section id="certifications" index="03" kicker="Certifications & badges" title="Certifications & Badges" aside="Earned & Planned">
      <div className="grid gap-5 md:gap-6">
        {/* EARNED */}
        <article aria-labelledby="earned-heading" className="border border-ink bg-surface p-4 md:bg-transparent md:p-8">
          <header className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 md:mb-6 md:pb-5">
            <div className="flex min-w-0 items-center gap-3 md:gap-4">
              <img src="/icons/aws.svg" alt="Amazon Web Services" width="44" height="44" className="h-9 w-9 shrink-0 object-contain md:h-11 md:w-11" />
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{awsEducate.program} · Earned</p>
                <h3 id="earned-heading" className="font-display text-base uppercase md:text-xl">{awsEducate.title}</h3>
              </div>
            </div>
            <span className="border border-line bg-canvas px-2.5 py-1 font-mono text-xs">{total} badges</span>
          </header>
          <ul className="mb-4 grid grid-cols-2 gap-2.5 md:mb-6 md:gap-3 lg:grid-cols-4">
            {awsEducate.badges.map((b, i) => (
              <li key={b} className="card flex min-w-0 flex-col justify-between gap-2.5 border border-line bg-canvas p-3 md:min-h-[132px] md:gap-0 md:p-4">
                <div className="flex items-center justify-between gap-2">
                  <img src="/icons/aws.svg" alt="" width="28" height="28" loading="lazy" decoding="async" className="h-6 w-6 shrink-0 object-contain md:h-7 md:w-7" />
                  <span className="font-mono text-[11px] text-muted md:text-xs">{pad(i + 1)} / {pad(total)}</span>
                </div>
                <div className="min-w-0">
                  <p className="break-words font-display text-[11px] leading-snug md:text-sm">{b}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-accent md:text-[11px]">AWS Educate badge</p>
                </div>
              </li>
            ))}
          </ul>
          <ActionLink href={links.credly} className="btn w-full">View AWS Educate Badges</ActionLink>
        </article>

        {/* PLANNED */}
        <article aria-labelledby="planned-heading" className="border border-dashed border-muted bg-canvas p-4 md:p-8">
          <header className="mb-4 md:mb-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Certification roadmap · Planned, not yet earned</p>
            <h3 id="planned-heading" className="font-display text-base uppercase md:text-xl">Upcoming Certifications</h3>
          </header>
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-2.5">
            {plannedCertifications.map((c) => (
              <li key={c.name} className="card flex min-w-0 items-center gap-2.5 border border-line bg-surface p-2.5 font-mono text-xs md:gap-3 md:p-3.5">
                <img src={`/icons/${c.icon}.svg`} alt="" width="28" height="28" loading="lazy" decoding="async" className="h-6 w-6 shrink-0 object-contain md:h-7 md:w-7" />
                <span className="min-w-0 leading-snug">{c.name}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
