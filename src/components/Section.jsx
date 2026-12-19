import { useScrollReveal } from '../hooks/useScrollReveal';

export function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const Comp = as;
  const ref = useScrollReveal();
  return (
    <Comp
      ref={ref}
      className={`fade-in-section ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Comp>
  );
}

export default function Section({ id, label, title, intro, children }) {
  return (
    <section id={id} className="py-20 sm:py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-sm font-mono font-medium uppercase tracking-widest mb-3 text-accent-700 dark:text-accent-500">
            {label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-dark-900 dark:text-dark-50">
            {title}
          </h2>
          {intro && (
            <p className="text-base mt-4 leading-relaxed text-dark-600 dark:text-dark-400">
              {intro}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }) {
  return (
    <span className="text-xs px-2.5 py-1 rounded-md font-mono border bg-dark-100 text-dark-600 border-dark-200 dark:bg-dark-800/60 dark:text-dark-300 dark:border-dark-700">
      {children}
    </span>
  );
}

export const card =
  'rounded-xl border border-dark-200 bg-white dark:border-dark-800 dark:bg-dark-900/50';
