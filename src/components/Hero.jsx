import { personal, stats, projects } from '../data/portfolio';
import { ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const ghostBtn =
  'inline-flex items-center gap-2 px-5 py-3 rounded-lg border font-semibold text-sm transition-colors border-dark-300 text-dark-700 hover:border-dark-500 hover:text-dark-900 dark:border-dark-700 dark:text-dark-300 dark:hover:border-dark-500 dark:hover:text-dark-100';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center px-6 pt-28 pb-16">
      <div className="hero-bg" aria-hidden />
      <div className="relative max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-8 text-sm font-medium border-dark-200 text-dark-600 bg-white/70 dark:border-dark-700 dark:text-dark-300 dark:bg-dark-900/60">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {personal.availability}
          <span className="text-dark-400 dark:text-dark-600">·</span>
          {personal.location}
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-5 text-dark-900 dark:text-dark-50">
          {personal.name}
        </h1>

        <p className="text-xl sm:text-2xl font-semibold mb-3 text-accent-700 dark:text-accent-400">
          {personal.role}
        </p>
        <p className="font-mono text-sm mb-8 text-dark-500 dark:text-dark-400">
          {personal.stack.join('  ·  ')}
        </p>

        <p className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4 max-w-2xl text-dark-800 dark:text-dark-100">
          {personal.tagline}
        </p>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed mb-10 text-dark-600 dark:text-dark-400">
          {personal.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent-500 text-dark-950 font-semibold text-sm hover:bg-accent-400 transition-colors"
          >
            <MailIcon /> Get in touch
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
            <GitHubIcon className="w-4 h-4" /> GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
            <LinkedInIcon className="w-4 h-4" /> LinkedIn
          </a>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-dark-500 dark:text-dark-400">
          Featured work
          {projects
            .filter((p) => p.featured && p.url)
            .map((p) => (
              <a
                key={p.title}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-accent-700 hover:underline dark:text-accent-400"
              >
                {p.title} <ExternalIcon className="w-3.5 h-3.5" />
              </a>
            ))}
        </p>

        <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 pt-8 border-t border-dark-200 dark:border-dark-800">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm mt-1 text-dark-500 dark:text-dark-400">{s.label}</dt>
              <dd className="text-3xl sm:text-4xl font-bold tracking-tight font-mono text-dark-900 dark:text-dark-50">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
