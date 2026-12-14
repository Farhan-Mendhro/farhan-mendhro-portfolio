import type { ReactNode } from 'react';

type Props = { id: string; index: string; kicker: string; title: string; aside?: string; children: ReactNode };

export default function Section({ id, index, kicker, title, aside, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border border-line bg-surface p-6 sm:p-10 lg:p-12">
      <header className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {index} // {kicker}
          </p>
          <h2 id={`${id}-heading`} className="mt-1 font-display text-2xl uppercase sm:text-3xl">
            {title}
          </h2>
        </div>
        {aside && <p className="hidden font-mono text-xs uppercase tracking-widest text-muted sm:block">{aside}</p>}
      </header>
      {children}
    </section>
  );
}
