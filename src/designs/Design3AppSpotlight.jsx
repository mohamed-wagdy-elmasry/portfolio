import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  ArrowUpRight,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
  CheckCircle2,
  Images,
  Send,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

function getStoreLabel(url) {
  if (!url) return null;
  if (url.includes('apple.com')) return 'App Store';
  if (url.includes('play.google.com')) return 'Google Play';
  return 'Live';
}

export default function Design3AppSpotlight({ t, lang, setLang, theme, setTheme, onSelectProject }) {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: t.contact.form.projectTypes[0],
    message: '',
  });
  const isAr = lang === 'ar';

  const spotlight = PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0];
  const shots = spotlight.screenshots || [];
  const storeLabel = getStoreLabel(spotlight.storeUrl);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${formData.projectType} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject: ${formData.projectType}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#111318] pb-24 transition-colors duration-300 dark:bg-[#07080D] dark:text-zinc-100">
      {/* Subtle Top Studio Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[420px] bg-gradient-to-b from-indigo-500/[0.08] via-transparent to-transparent dark:from-indigo-500/[0.12]" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#07080D]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="font-display text-sm font-bold tracking-tight">
            {t.hero.name.split(' ')[0]}{' '}
            <span className="text-indigo-600 dark:text-indigo-400">
              {t.hero.name.split(' ').slice(-1)[0]}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#spotlight" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
              {t.nav.projects}
            </a>
            <a href="#workflow" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
              {t.nav.pipeline}
            </a>
            <a href="#skills" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
              {t.nav.skills}
            </a>
            <a href="#journey" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
              {t.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-indigo-600 dark:hover:text-indigo-400">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold transition hover:border-indigo-500 dark:border-white/10 dark:hover:border-indigo-400 cursor-pointer"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 transition hover:border-indigo-500 dark:border-white/10 dark:hover:border-indigo-400 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
            >
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Modern Identity Hero */}
        <section className="flex flex-col items-center pt-14 pb-16 text-center lg:pt-20">
          {/* Sleek Identity Card */}
          <div className="inline-flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-zinc-200 bg-[#F4F5F8] px-4 py-2.5 dark:border-white/10 dark:bg-[#10121A]">
            <img
              src={PROFILE.avatarUrl}
              alt={t.hero.name}
              className="h-12 w-12 rounded-xl object-cover object-top ring-2 ring-indigo-500/30"
            />
            <div className="text-start">
              <p className="font-display text-sm font-bold">{t.hero.name}</p>
              <p className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {t.hero.badge}
              </p>
            </div>
            <div className="flex items-center gap-1.5 border-s border-zinc-300 ps-3 dark:border-white/10">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition hover:bg-white hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition hover:bg-white hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <h1 className="font-display mt-7 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
            {isAr ? (
              <>
                أبني تطبيقات موبايل{' '}
                <span className="text-indigo-600 dark:text-indigo-400">يحبها المستخدمون</span>{' '}
                وتعمل بكفاءة عالية
              </>
            ) : (
              <>
                I Build Mobile Apps That Look{' '}
                <span className="text-indigo-600 dark:text-indigo-400">Effortless</span> & Ship Fast
              </>
            )}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.hero.tagline}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#spotlight"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition hover:border-indigo-500 dark:border-white/15 dark:bg-[#10121A] dark:text-white"
            >
              <MessageCircle className="h-4 w-4 text-emerald-500" />
              <span>{t.contact.whatsappBtn}</span>
            </a>
          </div>

          {/* 4-column metric bar */}
          <div className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-4 rounded-2xl border border-zinc-200 bg-[#F4F5F8] p-5 dark:border-white/10 dark:bg-[#10121A] sm:grid-cols-4">
            {t.hero.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
                  {s.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive App Store Feature Dock + Full-Width Spotlight */}
        <section id="spotlight" className="scroll-mt-24 py-14">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {isAr ? 'اضغط على أيقونة أي تطبيق لمعاينته فوراً' : 'Tap Any App Icon to Inspect Live'}
            </h2>
          </div>

          {/* Horizontal App Icon Selector Dock */}
          <div className="mt-8 flex gap-3 overflow-x-auto pb-3 justify-start md:justify-center">
            {PROJECTS.map((p) => {
              const active = p.id === spotlight.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`relative flex shrink-0 flex-col items-center gap-2 rounded-2xl border px-3.5 py-3 transition cursor-pointer ${
                    active
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15'
                      : 'border-zinc-200 bg-[#F4F5F8] hover:border-indigo-300 dark:border-white/10 dark:bg-[#10121A] dark:hover:border-white/25'
                  }`}
                >
                  {p.icon ? (
                    <img
                      src={p.icon}
                      alt={p.name[lang]}
                      className="h-12 w-12 rounded-xl object-cover shadow-sm"
                    />
                  ) : (
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-xs font-bold text-white`}
                    >
                      {p.name.en.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="max-w-[78px] truncate text-[11px] font-semibold">
                    {p.name[lang].split('–')[0].trim()}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="spotlightActiveBar"
                      className="absolute bottom-1 h-1 w-8 rounded-full bg-indigo-600 dark:bg-indigo-400"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Full-Width Spotlight Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid items-center gap-8 rounded-[30px] border border-zinc-200 bg-[#F4F5F8] p-6 dark:border-white/10 dark:bg-[#10121A] sm:p-8 lg:grid-cols-12"
            >
              {/* Left App Details */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3.5">
                  {spotlight.icon ? (
                    <img
                      src={spotlight.icon}
                      alt=""
                      className="h-14 w-14 rounded-2xl object-cover shadow-lg ring-1 ring-black/10"
                    />
                  ) : (
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${spotlight.accent} text-base font-bold text-white`}
                    >
                      {spotlight.name.en.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {spotlight.platform}
                    </p>
                    <h3 className="font-display text-2xl font-bold leading-tight">
                      {spotlight.name[lang]}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {spotlight.summary[lang]}
                </p>

                <ul className="mt-5 space-y-2">
                  {spotlight.highlights[lang].slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {spotlight.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {spotlight.storeUrl && (
                    <a
                      href={spotlight.storeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{isAr ? `افتح على ${storeLabel}` : `Open on ${storeLabel}`}</span>
                    </a>
                  )}
                  <button
                    onClick={() => onSelectProject(spotlight)}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-xs font-bold text-zinc-900 transition hover:border-indigo-500 dark:border-white/15 dark:bg-white/5 dark:text-white cursor-pointer"
                  >
                    <Images className="h-3.5 w-3.5" />
                    <span>{isAr ? 'كل الصور والتفاصيل' : 'All Screenshots'}</span>
                  </button>
                </div>
              </div>

              {/* Right 3 Real Screenshots Side-by-Side */}
              <div className="lg:col-span-7">
                {spotlight.landscape && shots[0] ? (
                  <div className="space-y-3">
                    <img
                      src={shots[0]}
                      alt={spotlight.name[lang]}
                      onClick={() => onSelectProject(spotlight)}
                      className="w-full cursor-pointer rounded-2xl object-contain shadow-2xl ring-1 ring-black/10 transition hover:scale-[1.01] dark:ring-white/10"
                    />
                    {shots.length > 1 && (
                      <div className="grid grid-cols-2 gap-3">
                        {shots.slice(1, 3).map((s) => (
                          <img
                            key={s}
                            src={s}
                            alt=""
                            onClick={() => onSelectProject(spotlight)}
                            className="w-full cursor-pointer rounded-xl object-cover shadow-md ring-1 ring-black/10 transition hover:scale-[1.02] dark:ring-white/10"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : shots.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {shots.slice(0, 3).map((src, i) => (
                      <div
                        key={src}
                        onClick={() => onSelectProject(spotlight)}
                        className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-lg transition hover:-translate-y-1.5 dark:border-white/10 dark:bg-[#07080D] cursor-pointer"
                      >
                        <img
                          src={src}
                          alt={`${spotlight.name[lang]} screen ${i + 1}`}
                          className="aspect-[9/19] w-full rounded-xl object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-zinc-300 text-sm text-zinc-400 dark:border-white/15">
                    {spotlight.shortTag[lang]}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* All Projects Compact Quick-Scan Grid */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-start transition cursor-pointer ${
                  p.id === spotlight.id
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
                    : 'border-zinc-200 bg-white hover:border-indigo-300 dark:border-white/10 dark:bg-[#10121A]'
                }`}
              >
                {p.icon ? (
                  <img src={p.icon} alt="" className="h-10 w-10 shrink-0 rounded-xl object-cover" />
                ) : (
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} text-xs font-bold text-white`}
                  >
                    {p.name.en.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{p.name[lang]}</p>
                  <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    {p.platform}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" />
              </button>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section id="workflow" className="scroll-mt-24 py-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t.pipeline.title}</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.pipeline.stages.map((st) => (
              <div
                key={st.id}
                className="rounded-2xl border border-zinc-200 bg-[#F4F5F8] p-5 dark:border-white/10 dark:bg-[#10121A]"
              >
                <span className="font-mono-code text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {st.step}
                </span>
                <h3 className="font-display mt-3 text-sm font-bold">{st.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 py-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t.skills.title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {t.skills.categories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-zinc-200 bg-[#F4F5F8] p-6 dark:border-white/10 dark:bg-[#10121A]"
              >
                <h3 className="font-display text-base font-bold">{cat.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section id="journey" className="scroll-mt-24 py-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t.journey.title}</h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-zinc-200 bg-[#F4F5F8] p-6 dark:border-white/10 dark:bg-[#10121A] lg:col-span-5">
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {t.journey.work[0].period}
              </p>
              <h3 className="font-display mt-1 text-lg font-bold">{t.journey.work[0].role}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.journey.work[0].company}</p>
              <ul className="mt-4 space-y-2">
                {t.journey.work[0].bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {t.journey.education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-2xl border border-zinc-200 bg-[#F4F5F8] p-5 dark:border-white/10 dark:bg-[#10121A]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-zinc-500">{edu.period}</span>
                    <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400">
                      {edu.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-2.5 text-sm font-bold">{edu.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{edu.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-14">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-3xl bg-indigo-600 p-8 text-white lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-sm text-indigo-100">{t.contact.subtitle}</p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-white/15 p-3">
                  <span className="truncate text-xs font-semibold">{PROFILE.email}</span>
                  <button
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
                  </button>
                </div>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
                  >
                    <GithubIcon className="h-3.5 w-3.5" /> GitHub
                  </a>
                  {PROFILE.freelanceLinks.map((f) => (
                    <a
                      key={f.name}
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
                    >
                      <span>{f.name}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-zinc-200 bg-[#F4F5F8] p-7 dark:border-white/10 dark:bg-[#10121A] sm:p-8 lg:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    {t.contact.form.name}
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.contact.form.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                  {t.contact.form.projectType}
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-[#171A26]"
                >
                  {t.contact.form.projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-4">
                <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                  {t.contact.form.message}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-white/5"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contact.form.submit}</span>
                </button>
                {submitted && (
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {t.contact.form.sentTitle} {t.contact.form.sentDesc}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
          © {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}
        </footer>
      </main>
    </div>
  );
}
