import { links, profile, sections } from '../data/portfolio';
import ActionLink from './ActionLink';

const row = 'text-link inline-flex min-h-[44px] items-center gap-3 font-mono text-xs uppercase tracking-widest';
const iconRow = 'text-link inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest md:min-w-0 md:justify-start';
const LINKEDIN = 'M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z';

export default function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10 sm:px-6 md:pt-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-8 md:grid-cols-2 md:gap-10 md:pb-10 lg:grid-cols-3">
          <div className="text-center md:text-left">
            <p className="font-display text-lg">{profile.name}</p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-muted">{profile.role}</p>
          </div>
          <nav aria-label="Footer navigation" className="text-center md:text-left">
            <h2 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">Navigate</h2>
            <ul className="flex flex-wrap justify-center gap-x-5 md:block">{sections.filter((s) => s.id !== 'contact').map((s) => <li key={s.id}><a href={`#${s.id}`} className={row}>{s.label}</a></li>)}</ul>
          </nav>
          <div className="text-center md:text-left">
            <h2 id="contact-heading" className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</h2>
            <ul className="flex flex-wrap items-center justify-center gap-4 md:block">
              {links.github && <li><ActionLink href={links.github} className={iconRow}><img src="/icons/github.svg" alt="" width="20" height="20" className="h-5 w-5 invert" /><span className="sr-only md:not-sr-only">GitHub</span></ActionLink></li>}
              {links.linkedin && <li><ActionLink href={links.linkedin} className={iconRow}><svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={LINKEDIN} /></svg><span className="sr-only md:not-sr-only">LinkedIn</span></ActionLink></li>}
              {links.email && <li><a href={`mailto:${links.email}`} className={iconRow} aria-label="Email"><svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="M3 7l9 6 9-6" /></svg><span className="sr-only md:not-sr-only">Email</span></a></li>}
            </ul>
          </div>
        </div>
        <p className="pt-6 text-center font-mono text-xs text-muted md:text-left">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
