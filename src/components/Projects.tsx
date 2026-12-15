import { projects } from '../data/portfolio';
import Section from './Section';

const isSafeRepositoryUrl = (value: string) => /^https:\/\//i.test(value);

export default function Projects() {
  return (
    <Section id="projects" index="04" kicker="Projects" title="Projects" aside="Infrastructure & Automation">
      <ul className="grid grid-cols-1 gap-3 md:auto-rows-fr md:grid-cols-2 md:gap-4">
        {projects.map((project) => {
          const card = (
            <article className="project-card card flex min-w-0 flex-col gap-3 border border-line bg-surface p-4 md:h-full md:min-h-[250px] md:gap-4 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="min-w-0 font-display text-base leading-snug md:text-lg">{project.title}</h3>
                <img src="/icons/github.svg" alt="" aria-hidden="true" width="24" height="24" className="h-5 w-5 shrink-0 invert md:h-6 md:w-6" />
              </div>
              <p className="text-sm leading-relaxed text-ink/80">{project.description}</p>
              <ul className="flex flex-wrap gap-1.5 pt-1 md:mt-auto md:gap-2 md:pt-2" aria-label={`Technologies used in ${project.title}`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] md:px-2.5 md:py-1 md:text-xs">{tag}</li>
                ))}
              </ul>
            </article>
          );

          return (
            <li key={project.title} className="min-w-0 md:h-full">
              {isSafeRepositoryUrl(project.repoUrl) ? (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-link block md:h-full" aria-label={`Open ${project.title} GitHub repository`}>
                  {card}
                </a>
              ) : card}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
