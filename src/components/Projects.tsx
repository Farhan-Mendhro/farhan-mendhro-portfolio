import { projects } from '../data/portfolio';
import Section from './Section';

const isSafeRepositoryUrl = (value: string) => /^https:\/\//i.test(value);

export default function Projects() {
  return (
    <Section id="projects" index="04" kicker="Projects" title="Projects" aside="Infrastructure & Automation">
      <ul className="grid grid-cols-1 auto-rows-fr gap-4 md:grid-cols-2">
        {projects.map((project) => {
          const card = (
            <article className="project-card card flex h-full min-h-[250px] flex-col gap-4 border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg leading-snug">{project.title}</h3>
                <img src="/icons/github.svg" alt="" aria-hidden="true" width="24" height="24" className="h-6 w-6 shrink-0 invert" />
              </div>
              <p className="text-sm leading-relaxed text-ink/80">{project.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label={`Technologies used in ${project.title}`}>
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-line bg-canvas px-2.5 py-1 font-mono text-xs">{tag}</li>
                ))}
              </ul>
            </article>
          );

          return (
            <li key={project.title} className="h-full">
              {isSafeRepositoryUrl(project.repoUrl) ? (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-link block h-full" aria-label={`Open ${project.title} GitHub repository`}>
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
