import { projects } from '../data/portfolio';
import Section, { Reveal, Tag, card } from './Section';
import { ExternalIcon } from './Icons';

function ProjectCard({ project, index }) {
  const { title, subtitle, org, role, period, url, linkLabel, points, tech, featured } = project;

  return (
    <Reveal
      as="li"
      delay={(index % 2) * 80}
      className={`${featured ? 'md:col-span-2' : ''} h-full`}
    >
      <article
        className={`h-full flex flex-col p-6 sm:p-7 transition-colors hover:border-dark-300 dark:hover:border-dark-700 ${card} ${
          featured ? 'border-l-2 border-l-accent-500 dark:border-l-accent-500' : ''
        }`}
      >
        <p className="text-xs font-mono uppercase tracking-wider mb-3 text-accent-700 dark:text-accent-500">
          {org}
          {period && <span className="text-dark-500"> · {period}</span>}
        </p>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-bold text-dark-900 dark:text-dark-50 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {title}
          </h3>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold ${
                featured
                  ? 'px-3.5 py-2 rounded-lg bg-accent-500 text-dark-950 hover:bg-accent-400 transition-colors'
                  : 'text-accent-700 hover:underline dark:text-accent-400'
              }`}
            >
              {linkLabel ?? 'Visit'} <ExternalIcon />
              {!linkLabel && <span className="sr-only">{title}</span>}
            </a>
          )}
        </div>
        <p className="text-sm mt-1 mb-4 text-dark-500 dark:text-dark-400">
          {subtitle} · {role}
        </p>
        <ul className="space-y-2 mb-5 flex-1">
          {points.map((point) => (
            <li key={point} className="text-sm leading-relaxed text-dark-600 dark:text-dark-300">
              {point}
            </li>
          ))}
        </ul>
        {tech && (
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        )}
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Things I've built"
      intro="Products I built or helped build: SaaS for print businesses, a tool of my own, a fintech platform from scratch, and banking systems."
    >
      <ul className="grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </ul>
    </Section>
  );
}
