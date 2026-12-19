import { personal } from '../data/portfolio';
import { Reveal } from './Section';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, MailIcon } from './Icons';

const link =
  'inline-flex items-center gap-2 text-sm font-medium transition-colors text-dark-600 hover:text-accent-700 dark:text-dark-400 dark:hover:text-accent-400';

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 px-6">
      <Reveal className="max-w-3xl mx-auto text-center rounded-2xl border px-6 py-14 sm:px-12 border-dark-200 bg-dark-50 dark:border-dark-800 dark:bg-dark-900/50">
        <p className="text-sm font-mono font-medium uppercase tracking-widest mb-3 text-accent-700 dark:text-accent-500">
          Contact
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-dark-900 dark:text-dark-50">
          Let's work together
        </h2>
        <p className="text-base leading-relaxed mb-8 max-w-xl mx-auto text-dark-600 dark:text-dark-400">
          I'm open to senior full stack and product engineering roles,
          especially remote or Europe-friendly positions. If you're building
          something interesting, I'd love to hear about it.
        </p>

        <a
          href={`mailto:${personal.email}`}
          className="inline-flex items-center gap-2 max-w-full px-6 py-3.5 rounded-lg bg-accent-500 text-dark-950 font-semibold text-sm hover:bg-accent-400 transition-colors mb-8 break-all"
        >
          <MailIcon className="w-4 h-4 shrink-0" />
          {personal.email}
        </a>

        <div className="flex items-center justify-center gap-x-7 gap-y-3 flex-wrap">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <LinkedInIcon /> LinkedIn
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={link}>
            <GitHubIcon /> GitHub
          </a>
          <a href={`https://wa.me/91${personal.whatsapp}`} target="_blank" rel="noopener noreferrer" className={link}>
            <WhatsAppIcon /> WhatsApp
          </a>
        </div>

        <p className="mt-8 text-sm text-dark-500">
          {personal.location} · {personal.availability}
        </p>
      </Reveal>
    </section>
  );
}
