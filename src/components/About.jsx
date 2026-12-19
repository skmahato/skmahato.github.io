import { about, education, skills, learning } from '../data/portfolio';
import Section, { Reveal, card } from './Section';

const chip =
  'text-xs px-2 py-1 rounded-md border border-dark-200 bg-dark-50 text-dark-700 dark:border-dark-700 dark:bg-dark-800/60 dark:text-dark-200';
const heading = 'text-xs font-semibold uppercase tracking-wider mb-2 text-dark-500 dark:text-dark-400';

export default function About() {
  return (
    <Section id="about" label="About" title="I build things, ship them, and stand behind them.">
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3">
          <Reveal className="space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-dark-600 dark:text-dark-300">
                {p}
              </p>
            ))}
          </Reveal>
          <ul className="grid sm:grid-cols-2 gap-4 mt-10">
            {about.strengths.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className={`p-5 ${card}`}>
                <p className="font-mono text-xs mb-2 text-accent-700 dark:text-accent-500">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="font-semibold mb-1.5 text-dark-900 dark:text-dark-100">{s.title}</h3>
                <p className="text-sm leading-relaxed text-dark-600 dark:text-dark-400">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className={`lg:col-span-2 p-6 space-y-6 self-start ${card}`} delay={100}>
          <div id="skills">
            <h3 className="text-sm font-mono font-medium uppercase tracking-widest mb-4 text-accent-700 dark:text-accent-500">
              Skills
            </h3>
            <dl className="space-y-4">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <dt className={heading}>{category}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span key={item} className={chip}>
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
              <div>
                <dt className={heading}>Currently learning</dt>
                <dd className="text-sm text-dark-700 dark:text-dark-300">{learning.join(' · ')}</dd>
              </div>
            </dl>
          </div>
          <hr className="border-dark-200 dark:border-dark-800" />
          <div>
            <h3 className={heading}>Education</h3>
            <p className="text-sm font-semibold text-dark-900 dark:text-dark-100">{education.degree}</p>
            <p className="text-sm text-dark-600 dark:text-dark-400">{education.school}</p>
            <p className="text-xs font-mono mt-1 text-dark-500">{education.period}</p>
          </div>
          <div>
            <h3 className={heading}>Recognition</h3>
            <p className="text-sm text-dark-700 dark:text-dark-300">{education.award}</p>
          </div>
          <div>
            <h3 className={heading}>Languages</h3>
            <p className="text-sm text-dark-700 dark:text-dark-300">{education.languages.join(' · ')}</p>
          </div>
        </Reveal>
      </div>

    </Section>
  );
}
