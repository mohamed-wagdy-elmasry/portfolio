import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  ArrowUpRight,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';

function getStoreBadge(url) {
  if (!url) return null;
  if (url.includes('apple.com')) return 'App Store';
  if (url.includes('play.google.com')) return 'Google Play';
  return 'Live';
}

export default function Design2ModernPro({ t, lang, setLang, theme, setTheme, onSelectProject }) {
  const [filter, setFilter] = useState('all');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: t.contact.form.projectTypes[0],
    message: '',
  });
  const isAr = lang === 'ar';

  const storeApps = PROJECTS.filter((p) => p.icon);
  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));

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
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-24 transition-colors duration-300 dark:bg-[#0B1120] dark:text-slate-100">
      {/* Crisp Agency Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0B1120]/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-xs font-extrabold text-white">
              MW
            </span>
            <span className="font-display text-sm font-bold">{t.hero.name.split(' ')[0]}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <a href="#projects" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.projects}
            </a>
            <a href="#process" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.pipeline}
            </a>
            <a href="#skills" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.skills}
            </a>
            <a href="#journey" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{isAr ? 'تواصل واتساب' : 'Hire Me'}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Asymmetric High-Conversion Hero */}
        <section className="grid items-center gap-12 pt-14 pb-20 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/25 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.hero.badge}
            </span>

            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {isAr ? (
                <>
                  أحوّل فكرتك إلى تطبيق{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">منشور على المتاجر</span>
                </>
              ) : (
                <>
                  Turning App Ideas Into{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">Store-Ready</span>{' '}
                  Products
                </>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.hero.tagline}
            </p>

            {/* Trust Bar with Overlapping Real App Icons */}
            <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {storeApps.slice(0, 6).map((app) => (
                  <img
                    key={app.id}
                    src={app.icon}
                    alt={app.name[lang]}
                    className="h-8 w-8 rounded-lg object-cover ring-2 ring-white dark:ring-slate-900"
                  />
                ))}
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900 dark:text-white">
                  {isAr ? '6 تطبيقات حقيقية على المتاجر' : '6 Live Apps Shipped'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Apple App Store & Google Play
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Framed Portrait + Floating Badges */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[380px]">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2.5 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
                <img
                  src={PROFILE.avatarUrl}
                  alt={t.hero.name}
                  className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                className="absolute -start-4 top-8 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <p className="font-display text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                  6+
                </p>
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-300">
                  {isAr ? 'تطبيقات منشورة' : 'Store Releases'}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className="absolute -end-4 bottom-8 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-xs font-bold">95% NTI</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">UI/UX Graduate</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3-Column Visual Project Showcase Grid */}
        <section id="projects" className="scroll-mt-24 py-16">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                {t.projects.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t.projects.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.projects.filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                    filter === f.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const shots = project.screenshots || [];
              const storeLabel = getStoreBadge(project.storeUrl);

              return (
                <motion.div
                  layout
                  key={project.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => onSelectProject(project)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 cursor-pointer"
                >
                  {/* Visual Studio Header with Real Phone Screenshot */}
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200/70 p-4 dark:from-slate-800/80 dark:to-slate-950">
                    {project.icon && (
                      <img
                        src={project.icon}
                        alt=""
                        className="absolute start-3 top-3 z-10 h-10 w-10 rounded-xl object-cover shadow-md ring-2 ring-white dark:ring-slate-900"
                      />
                    )}

                    {storeLabel && (
                      <span className="absolute end-3 top-3 z-10 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                        {storeLabel}
                      </span>
                    )}

                    {project.landscape && shots[0] ? (
                      <img
                        src={shots[0]}
                        alt={project.name[lang]}
                        className="w-full rounded-xl object-contain shadow-xl ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : shots[0] ? (
                      <div className="h-[225px] w-[112px] overflow-hidden rounded-[20px] border-[4px] border-slate-900 bg-slate-950 shadow-2xl transition-transform duration-300 group-hover:scale-105 dark:border-slate-700">
                        <img
                          src={shots[0]}
                          alt={project.name[lang]}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">
                        {project.shortTag[lang]}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {project.name[lang]}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.summary[lang]}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {isAr ? 'عرض الصور والتفاصيل' : 'View Details'}
                      </span>

                      {project.storeUrl && (
                        <a
                          href={project.storeUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-800 transition hover:bg-emerald-600 hover:text-white dark:bg-slate-800 dark:text-slate-200"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{storeLabel}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* How We Ship Your App — 5 Always-Visible Steps */}
        <section id="process" className="scroll-mt-24 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {t.pipeline.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t.pipeline.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.pipeline.stages.map((stage) => (
              <div
                key={stage.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {stage.step}
                </span>
                <h3 className="font-display mt-3 text-sm font-bold">{stage.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Grid */}
        <section id="skills" className="scroll-mt-24 py-12">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t.skills.title}</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {t.skills.categories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-display text-base font-bold text-emerald-600 dark:text-emerald-400">
                  {cat.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="journey" className="scroll-mt-24 py-14">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">{t.journey.title}</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 border-s-4 border-s-emerald-600 bg-white p-6 dark:border-slate-800 dark:border-s-emerald-500 dark:bg-slate-900 lg:col-span-5">
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {t.journey.work[0].period}
              </p>
              <h3 className="font-display mt-1 text-xl font-bold">{t.journey.work[0].role}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.journey.work[0].company}
              </p>
              <ul className="mt-4 space-y-2.5">
                {t.journey.work[0].bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {t.journey.education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-500">{edu.period}</span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                      {edu.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-2.5 text-sm font-bold">{edu.title}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{edu.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* High-Conversion Contact Section */}
        <section id="contact" className="scroll-mt-24 py-16">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="grid lg:grid-cols-12">
              <div className="bg-emerald-600 p-8 text-white lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-100">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-sm text-emerald-50/90">{t.contact.subtitle}</p>

                <div className="mt-7 space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-white/15 p-3">
                    <span className="truncate text-xs font-semibold">{PROFILE.email}</span>
                    <button
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700 cursor-pointer"
                    >
                      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
                    </button>
                  </div>

                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    <span>{t.contact.whatsappBtn}</span>
                  </a>

                  <div className="flex flex-wrap gap-2 pt-3">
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

              <form onSubmit={handleSubmit} className="p-7 sm:p-9 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t.contact.form.name}
                    </label>
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.form.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {t.contact.form.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {t.contact.form.projectType}
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
                  >
                    {t.contact.form.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-4">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-500 cursor-pointer"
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
          </div>
        </section>

        <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}
        </footer>
      </main>
    </div>
  );
}
