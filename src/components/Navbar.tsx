import { useEffect, useState } from 'react';
import { profile, sections } from '../data/portfolio';
import ResumeAction from './ResumeAction';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const linkClass = 'text-link nav-link inline-flex min-h-[44px] items-center font-mono text-xs font-medium uppercase tracking-widest';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <a href="#top" className="text-link inline-flex min-h-[44px] items-center font-display text-xs tracking-wider sm:text-sm">| {profile.name.toUpperCase()} |</a>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={linkClass}>{s.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ResumeAction className="btn hidden lg:inline-flex" />
            <button
              type="button"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={open ? 'M4 4l12 12M16 4L4 16' : 'M3 5h14M3 10h14M3 15h14'} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-4 pb-4 pt-1 sm:px-6">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className={`${linkClass} min-h-[48px] border-b border-line text-sm`}>{s.label}</a>
            ))}
            <ResumeAction className="btn mt-4" />
          </nav>
        </div>
      )}
    </header>
  );
}
