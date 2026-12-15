import { useEffect, useRef } from 'react';
import { links, resumeDocument } from '../data/portfolio';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ResumeModal({ open, onClose }: Props) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="resume-modal-panel relative flex max-h-[90dvh] w-full max-w-4xl flex-col border border-line bg-surface text-ink shadow-2xl">
        <header className="resume-modal-header flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-4 py-3 sm:px-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Resume // Preview</p>
            <h2 id="resume-modal-title" className="font-display text-sm uppercase tracking-wider sm:text-base">
              {resumeDocument.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn min-h-[40px] px-3 text-xs sm:px-4"
            >
              Print
            </button>
            {links.resume && (
              <a
                href={links.resume}
                download="Farhan-Mendhro-Resume.pdf"
                className="btn btn-solid min-h-[40px] px-3 text-xs sm:px-4"
              >
                Download PDF
              </a>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" />
              </svg>
            </button>
          </div>
        </header>

        <div className="resume-modal-body overflow-y-auto p-5 sm:p-8 lg:p-10">
          <article className="resume-doc mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-ink/90">
            <header className="border-b border-line pb-5 text-center">
              <h3 className="font-display text-2xl tracking-wide text-ink sm:text-3xl">
                {resumeDocument.name}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
                {resumeDocument.role}
              </p>
              <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
                <a href={`mailto:${resumeDocument.contact.email}`} className="text-link underline underline-offset-4">
                  {resumeDocument.contact.email}
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={resumeDocument.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline underline-offset-4"
                >
                  {resumeDocument.contact.linkedinLabel}
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={resumeDocument.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline underline-offset-4"
                >
                  {resumeDocument.contact.githubLabel}
                </a>
              </p>
            </header>

            <section aria-labelledby="cv-about" className="space-y-2">
              <h4 id="cv-about" className="border-b border-line pb-1 font-display text-xs uppercase tracking-[0.18em] text-accent sm:text-sm">
                ABOUT ME
              </h4>
              <p>{resumeDocument.about}</p>
            </section>

            <section aria-labelledby="cv-stack" className="space-y-2">
              <h4 id="cv-stack" className="border-b border-line pb-1 font-display text-xs uppercase tracking-[0.18em] text-accent sm:text-sm">
                TECH STACK
              </h4>
              <ul className="space-y-1.5">
                {resumeDocument.techStack.map((item) => (
                  <li key={item.label}>
                    <span className="font-semibold text-ink">{item.label}:</span> {item.value}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="cv-projects" className="space-y-3">
              <h4 id="cv-projects" className="border-b border-line pb-1 font-display text-xs uppercase tracking-[0.18em] text-accent sm:text-sm">
                PROJECTS
              </h4>
              <div className="space-y-3.5">
                {resumeDocument.projects.map((project) => (
                  <div key={project.title} className="space-y-1">
                    <h5 className="font-semibold text-ink">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link hover:underline hover:underline-offset-4"
                      >
                        {project.title}
                      </a>
                    </h5>
                    <ul className="list-disc pl-5 text-ink/85">
                      <li>{project.bullet}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-education" className="space-y-2">
              <h4 id="cv-education" className="border-b border-line pb-1 font-display text-xs uppercase tracking-[0.18em] text-accent sm:text-sm">
                EDUCATION
              </h4>
              <p className="font-medium text-ink">{resumeDocument.education}</p>
            </section>

            <section aria-labelledby="cv-certs" className="space-y-2">
              <h4 id="cv-certs" className="border-b border-line pb-1 font-display text-xs uppercase tracking-[0.18em] text-accent sm:text-sm">
                CERTIFICATIONS & BADGES
              </h4>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-ink">{resumeDocument.certifications.title}</p>
                <a
                  href={resumeDocument.certifications.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link font-mono text-xs underline underline-offset-4"
                >
                  {resumeDocument.certifications.linkLabel}
                </a>
              </div>
              <p className="text-ink/85">{resumeDocument.certifications.details}</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
