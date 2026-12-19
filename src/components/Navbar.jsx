import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({ lang, setLang, theme, setTheme, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#pipeline', label: t.nav.pipeline },
    { href: '#skills', label: t.nav.skills },
    { href: '#journey', label: t.nav.experience },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F7F6F2]/85 dark:bg-[#08080A]/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.07]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#9E7B2F]/40 bg-[#111113] shadow-sm transition group-hover:border-[#D4AF37] group-hover:scale-105 dark:border-[#D4AF37]/45 dark:bg-[#0E0E12]">
            <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M7 22V10L16 17.5L25 10V22"
                stroke="#D4AF37"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="23.5" r="1.4" fill="#D4AF37" />
            </svg>
          </span>
          <span className="font-display text-sm font-bold tracking-[0.14em] uppercase text-[#111113] dark:text-[#F5F5F2]">
            {t.brand}
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-xs font-medium tracking-[0.12em] uppercase text-stone-600 transition-colors hover:text-[#111113] dark:text-zinc-400 dark:hover:text-[#F5F5F2] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4AF37] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="rounded-full border border-black/10 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37] cursor-pointer"
          >
            {lang === 'en' ? 'العربية' : 'EN'}
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-[#D4AF37] dark:hover:border-[#D4AF37] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <a
            href={PROFILE.cvUrl}
            download="Mohamed-Wagdy-Elmasry-CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F5F5F2] transition hover:bg-[#9E7B2F] dark:bg-[#F5F5F2] dark:text-[#08080A] dark:hover:bg-[#D4AF37]"
          >
            <span>{t.nav.resume}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Menu"
            className="flex lg:hidden h-8 w-8 items-center justify-center rounded-full border border-black/10 dark:border-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/[0.06] bg-[#F7F6F2] dark:border-white/[0.08] dark:bg-[#08080A] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-medium text-stone-700 hover:text-[#9E7B2F] dark:text-zinc-300 dark:hover:text-[#D4AF37]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PROFILE.cvUrl}
                download="Mohamed-Wagdy-Elmasry-CV.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111113] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F5F2] dark:bg-[#D4AF37] dark:text-[#08080A]"
              >
                <span>{t.nav.resume}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
