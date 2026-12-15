import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { profile, sections } from '../data/portfolio';
import ResumeAction from './ResumeAction';

type Props = {
  onOpenResume: () => void;
};

export default function Navbar({ onOpenResume }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const skipRestoreFocusRef = useRef(false);

  const closeDrawer = useCallback((restoreFocus = true) => {
    skipRestoreFocusRef.current = !restoreFocus;
    setOpen(false);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) closeDrawer(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [closeDrawer]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (!skipRestoreFocusRef.current) {
        trigger?.focus();
      }
      skipRestoreFocusRef.current = false;
    };
  }, [open, closeDrawer]);

  const linkClass = 'text-link nav-link inline-flex min-h-[44px] items-center font-mono text-xs font-medium uppercase tracking-widest';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <a href="#top" className="text-link inline-flex min-h-[44px] min-w-0 items-center truncate font-display text-[11px] tracking-wider sm:text-sm">
            | {profile.name.toUpperCase()} |
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={linkClass}>{s.label}</a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <ResumeAction className="btn hidden lg:inline-flex" onOpen={onOpenResume} />
            <button
              ref={triggerRef}
              type="button"
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-drawer"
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

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="drawer-overlay fixed inset-0 bg-black/80 backdrop-blur-xs"
              aria-hidden="true"
              onClick={() => closeDrawer(true)}
            />
            <div
              ref={drawerRef}
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="drawer-panel fixed inset-y-0 right-0 flex w-[min(85vw,320px)] flex-col border-l border-line bg-surface p-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-ink shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Navigation</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => closeDrawer(true)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </div>
              <nav aria-label="Mobile" className="mt-2 flex flex-1 flex-col overflow-y-auto">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => closeDrawer(false)}
                    className={`${linkClass} min-h-[48px] border-b border-line text-sm`}
                  >
                    {s.label}
                  </a>
                ))}
                <div className="mt-6">
                  <ResumeAction
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 border border-accent bg-transparent py-3 font-mono text-xs font-semibold tracking-wider text-ink transition-colors hover:bg-accent/15"
                    onOpen={() => {
                      closeDrawer(false);
                      onOpenResume();
                    }}
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                      <path d="M10 9H8" />
                      <path d="M16 13H8" />
                      <path d="M16 17H8" />
                    </svg>
                    <span>View Resume</span>
                  </ResumeAction>
                </div>
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
