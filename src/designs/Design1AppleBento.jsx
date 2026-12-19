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
  Images,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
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

export default function Design1AppleBento({ t, lang, setLang, theme, setTheme, onSelectProject }) {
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
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] pb-24 transition-colors duration-300 dark:bg-[#09090B] dark:text-[#F5F5F7]">
      {/* Apple-clean Top Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-[#FBFBFD]/80 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#09090B]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src={PROFILE.avatarUrl}
              alt={t.hero.name}
              className="h-8 w-8 rounded-full object-cover object-top ring-1 ring-black/10 dark:ring-white/15"
            />
            <span className="font-display text-sm font-bold tracking-tight">{t.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#projects" className="transition hover:text-zinc-950 dark:hover:text-white">
              {t.nav.projects}
            </a>
            <a href="#pipeline" className="transition hover:text-zinc-950 dark:hover:text-white">
              {t.nav.pipeline}
            </a>
            <a href="#about" className="transition hover:text-zinc-950 dark:hover:text-white">
              {t.nav.about}
            </a>
            <a href="#journey" className="transition hover:text-zinc-950 dark:hover:text-white">
              {t.nav.experience}
            </a>
            <a href="#contact" className="transition hover:text-zinc-950 dark:hover:text-white">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 cursor-pointer"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-zinc-950"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero — Apple Keynote Split */}
        <section className="grid items-center gap-10 pt-14 pb-20 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t.hero.badge}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="font-display mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
            >
              {t.hero.name}
              <span className="mt-2 block text-2xl font-semibold text-zinc-500 dark:text-zinc-400 sm:text-4xl">
                {isAr ? 'مطور تطبيقات Flutter لنظامي iOS و Android' : 'Flutter Apps Shipped to Millions'}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {t.hero.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-white dark:text-zinc-950"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </motion.div>

            {/* Clean Apple 4-stat bar */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {t.hero.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm dark:border-white/[0.08] dark:bg-[#141418]"
                >
                  <p className="font-display text-2xl font-bold tracking-tight">{s.value}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Sleek Studio Portrait Card + Real App Icons Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-zinc-200/80 bg-white shadow-xl dark:border-white/[0.08] dark:bg-[#141418]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={PROFILE.avatarUrl}
                  alt={t.hero.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Floating glass bar showing 6 REAL App Icons */}
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-black/55 p-3 text-white backdrop-blur-xl">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                  {isAr ? '6 تطبيقات منشورة على المتاجر الرسمية' : '6 Live Apps on App Store & Google Play'}
                </p>
                <div className="flex items-center justify-between gap-2">
                  {storeApps.slice(0, 6).map((app) => (
                    <button
                      key={app.id}
                      onClick={() => onSelectProject(app)}
                      title={app.name[lang]}
                      className="group relative h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/25 transition hover:-translate-y-1 hover:scale-105 cursor-pointer"
                    >
                      <img
                        src={app.icon}
                        alt={app.name[lang]}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects — Apple Keynote Fanned Screenshot Cards */}
        <section id="projects" className="scroll-mt-24 py-16">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t.projects.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
                {t.projects.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.projects.filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    filter === f.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:bg-[#141418] dark:text-zinc-300 dark:hover:bg-white/10'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => {
              const shots = project.screenshots || [];
              const storeLabel = getStoreBadge(project.storeUrl);

              return (
                <motion.div
                  layout
                  key={project.id}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => onSelectProject(project)}
                  className="group flex flex-col overflow-hidden rounded-[30px] border border-zinc-200/80 bg-white shadow-sm transition hover:shadow-xl dark:border-white/[0.08] dark:bg-[#141418] cursor-pointer"
                >
                  {/* Card Top Metadata */}
                  <div className="flex items-start justify-between gap-4 p-6 pb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      {project.icon ? (
                        <img
                          src={project.icon}
                          alt={project.name[lang]}
                          className="h-12 w-12 shrink-0 rounded-2xl object-cover shadow-md ring-1 ring-black/10 dark:ring-white/10"
                        />
                      ) : (
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} text-sm font-bold text-white shadow-md`}
                        >
                          {project.name.en.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-display truncate text-lg font-bold tracking-tight">
                          {project.name[lang]}
                        </h3>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {project.platform}
                        </p>
                      </div>
                    </div>

                    {storeLabel && (
                      <a
                        href={project.storeUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-85 dark:bg-white dark:text-zinc-950"
                      >
                        <span>{storeLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  {/* Fanned Real Screenshot Visual Stage */}
                  <div className="relative mx-4 flex h-[280px] items-end justify-center overflow-hidden rounded-2xl bg-zinc-100 px-4 pt-6 dark:bg-[#0C0C10]">
                    {project.landscape && shots[0] ? (
                      <img
                        src={shots[0]}
                        alt={project.name[lang]}
                        className="mb-6 w-full max-w-[440px] rounded-xl object-contain shadow-2xl ring-1 ring-black/10 transition-transform duration-500 group-hover:scale-[1.03] dark:ring-white/10"
                      />
                    ) : shots.length > 0 ? (
                      <div className="flex items-end justify-center -space-x-5 rtl:space-x-reverse pb-0">
                        {shots[1] && (
                          <img
                            src={shots[1]}
                            alt=""
                            className="h-[210px] w-auto -rotate-6 rounded-t-2xl object-cover object-top shadow-xl ring-1 ring-black/10 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-rotate-8 rtl:rotate-6 rtl:group-hover:translate-x-2 dark:ring-white/10"
                          />
                        )}
                        <img
                          src={shots[0]}
                          alt={project.name[lang]}
                          className="relative z-10 h-[242px] w-auto rounded-t-2xl object-cover object-top shadow-2xl ring-1 ring-black/15 transition-transform duration-500 group-hover:-translate-y-2 dark:ring-white/15"
                        />
                        {shots[2] && (
                          <img
                            src={shots[2]}
                            alt=""
                            className="h-[210px] w-auto rotate-6 rounded-t-2xl object-cover object-top shadow-xl ring-1 ring-black/10 transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-8 rtl:-rotate-6 rtl:group-hover:-translate-x-2 dark:ring-white/10"
                          />
                        )}
                      </div>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                        {project.shortTag[lang]}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-1 flex-col justify-between p-6 pt-5">
                    <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 group-hover:underline dark:text-white">
                        <Images className="h-3.5 w-3.5" />
                        <span>{isAr ? 'معرض الصور والتفاصيل' : 'Gallery & Details'}</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Bento Grid: About + Workflow + Skills */}
        <section id="about" className="scroll-mt-24 py-16">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Bio Bento Card */}
            <div className="rounded-[30px] border border-zinc-200/80 bg-white p-7 dark:border-white/[0.08] dark:bg-[#141418] lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {t.about.eyebrow}
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.about.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {t.about.description}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.about.locationValue}</span>
              </div>
            </div>

            {/* 3 Highlights Bento Card */}
            <div className="grid gap-4 lg:col-span-5">
              {t.about.highlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-3xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141418]"
                >
                  <h3 className="font-display text-base font-bold">{h.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Pipeline — Clean Horizontal Bento */}
        <section id="pipeline" className="scroll-mt-24 py-12">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {t.pipeline.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {t.pipeline.subtitle}
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.pipeline.stages.map((stage) => (
              <div
                key={stage.id}
                className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141418]"
              >
                <div>
                  <span className="font-mono-code text-xs font-semibold text-zinc-400">
                    {stage.step}
                  </span>
                  <h3 className="font-display mt-3 text-sm font-bold">{stage.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {stage.desc}
                  </p>
                </div>
                <p className="mt-4 text-[11px] font-semibold text-zinc-500 dark:text-zinc-300">
                  {stage.short}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Bento */}
        <section className="py-12">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {t.skills.title}
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {t.skills.categories.map((cat) => (
              <div
                key={cat.id}
                className="rounded-3xl border border-zinc-200/80 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141418]"
              >
                <h3 className="font-display text-base font-bold">{cat.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-200"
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
        <section id="journey" className="scroll-mt-24 py-12">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {t.journey.title}
          </h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-12">
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 dark:border-white/[0.08] dark:bg-[#141418] lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <Briefcase className="h-4 w-4" />
                <span>{t.journey.workTitle}</span>
              </div>
              {t.journey.work.map((job) => (
                <div key={job.role} className="mt-4">
                  <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    {job.period}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold">{job.role}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{job.company}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {t.journey.education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-3xl border border-zinc-200/80 bg-white p-5 dark:border-white/[0.08] dark:bg-[#141418]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-700 dark:bg-white/[0.08] dark:text-zinc-200">
                      <Award className="h-3 w-3" />
                      {edu.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-sm font-bold">{edu.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{edu.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Bento */}
        <section id="contact" className="scroll-mt-24 py-16">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[32px] bg-zinc-900 p-8 text-white dark:bg-white dark:text-zinc-950 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest opacity-60">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold leading-tight">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-sm opacity-75">{t.contact.subtitle}</p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 p-3 dark:bg-black/5">
                  <span className="truncate text-xs font-medium">{PROFILE.email}</span>
                  <button
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[11px] font-bold text-zinc-900 dark:bg-zinc-900 dark:text-white cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
                  </button>
                </div>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>

                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/20"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/20"
                  >
                    <GithubIcon className="h-3.5 w-3.5" /> GitHub
                  </a>
                  {PROFILE.freelanceLinks.map((f) => (
                    <a
                      key={f.name}
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/20"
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
              className="rounded-[32px] border border-zinc-200/80 bg-white p-7 dark:border-white/[0.08] dark:bg-[#141418] sm:p-8 lg:col-span-7"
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
                    className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-zinc-900 dark:border-white/10 dark:bg-white/5 dark:focus:border-white"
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
                    className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-zinc-900 dark:border-white/10 dark:bg-white/5 dark:focus:border-white"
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
                  className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-zinc-900 dark:border-white/10 dark:bg-[#1C1C22] dark:focus:border-white"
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
                  className="mt-1.5 w-full resize-none rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-zinc-900 dark:border-white/10 dark:bg-white/5 dark:focus:border-white"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-zinc-950 cursor-pointer"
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

        <footer className="border-t border-zinc-200/70 py-8 text-center text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400">
          © {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}
        </footer>
      </main>
    </div>
  );
}
