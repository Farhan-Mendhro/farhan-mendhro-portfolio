import type { ReactNode } from 'react';

type Props = { id: string; index: string; kicker: string; title: string; aside?: string; children: ReactNode };

export default function Section({ id, index, kicker, title, aside, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-0 bg-transparent p-0 md:border md:border-line md:bg-surface md:p-10 lg:p-12">
      <header className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3 md:mb-8 md:pb-4">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {index} // {kicker}
          </p>
          <h2 id={`${id}-heading`} className="mt-1 font-display text-xl uppercase md:text-3xl">
            {title}
          </h2>
        </div>
        {aside && <p className="hidden font-mono text-xs uppercase tracking-widest text-muted sm:block">{aside}</p>}
      </header>
      {children}
    </section>
  );
}
