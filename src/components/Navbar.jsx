import { useState, useEffect } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { SunIcon, MoonIcon } from './Icons';

const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];
const sectionIds = navLinks.map((l) => l.id);

export default function Navbar({ isDark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || mobileOpen;
  const iconBtn =
    'p-2 rounded-lg transition-colors text-dark-600 hover:text-dark-900 hover:bg-dark-100 dark:text-dark-400 dark:hover:text-dark-100 dark:hover:bg-dark-800';

  return (
    <nav
      aria-label="Primary"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        solid
          ? 'bg-white/85 border-dark-200 backdrop-blur-md dark:bg-dark-950/85 dark:border-dark-800'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-mono font-bold text-lg text-accent-700 dark:text-accent-500"
        >
          SM<span className="text-dark-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={`text-sm font-medium transition-colors ${
                active === link.id
                  ? 'text-accent-700 dark:text-accent-400'
                  : 'text-dark-600 hover:text-dark-900 dark:text-dark-400 dark:hover:text-dark-100'
              }`}
            >
              {link.label}
            </a>
          ))}
          <button onClick={toggleDark} className={iconBtn} aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button onClick={toggleDark} className={iconBtn} aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className={iconBtn}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t px-6 py-3 border-dark-200 dark:border-dark-800">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm font-medium ${
                active === link.id
                  ? 'text-accent-700 dark:text-accent-400'
                  : 'text-dark-600 dark:text-dark-400'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
