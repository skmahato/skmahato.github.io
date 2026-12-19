import { experience } from '../data/portfolio';
import Section, { Reveal, Tag } from './Section';

export default function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I've worked"
      intro="SaaS, automotive web, fintech and banking, across four companies since 2018."
    >
      <ol className="relative border-l border-dark-200 dark:border-dark-800 ml-1.5">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} className="relative pl-8 pb-12 last:pb-0">
            <span
              aria-hidden
              className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-dark-950 ${
                i === 0 ? 'bg-accent-500' : 'bg-dark-300 dark:bg-dark-600'
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-bold text-dark-900 dark:text-dark-50">{job.title}</h3>
              <p className="text-sm font-mono text-dark-500 dark:text-dark-400">{job.period}</p>
            </div>
            <p className="text-sm mt-0.5 mb-4 text-dark-600 dark:text-dark-400">
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent-700 hover:underline dark:text-accent-400"
              >
                {job.company}
              </a>
              {' · '}
              {job.location}
            </p>
            <ul className="space-y-2.5">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-dark-600 dark:text-dark-300">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dark-300 dark:bg-dark-600" />
                  {point}
                </li>
              ))}
            </ul>
            {job.tech && (
              <div className="flex flex-wrap gap-2 mt-5">
                {job.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
