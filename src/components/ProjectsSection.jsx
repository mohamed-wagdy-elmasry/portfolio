import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, ExternalLink, Globe } from 'lucide-react';
import PhoneStage3D from './PhoneStage3D';
import { PROJECTS, PROFILE } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

export default function ProjectsSection({ t, lang }) {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);
  const [modalProject, setModalProject] = useState(null);

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));

  // Background-preload all app icons & primary screenshots after initial hero paint
  useEffect(() => {
    const timer = setTimeout(() => {
      PROJECTS.forEach((p) => {
        if (p.icon) {
          const i = new Image();
          i.src = p.icon;
        }
        if (p.screenshots?.[0]) {
          const s = new Image();
          s.src = p.screenshots[0];
        }
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Immediately preload remaining slides for the currently selected project
  useEffect(() => {
    (activeProject?.screenshots || []).slice(1).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [activeProject?.id]);

  const mostaqlUrl = PROFILE.freelanceLinks.find((l) => l.name === 'Mostaql')?.url;

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
            02 / {t.projects.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
            {t.projects.title}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {t.projects.filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition cursor-pointer ${
                filter === f.id
                  ? 'bg-[#111113] text-[#F5F5F2] dark:bg-[#D4AF37] dark:text-[#08080A]'
                  : 'border border-black/10 text-stone-600 hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08] lg:col-span-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isSelected = activeProject.id === project.id;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  onMouseEnter={() => setActiveProject(project)}
                  onClick={() => setActiveProject(project)}
                  className={`group relative py-6 transition-colors cursor-pointer ${
                    isSelected ? 'bg-black/[0.02] dark:bg-white/[0.025] px-4 -mx-4 rounded-2xl' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-code text-xs transition-colors ${
                          isSelected
                            ? 'text-[#9E7B2F] dark:text-[#D4AF37] font-bold'
                            : 'text-stone-400 dark:text-zinc-600'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="flex items-center gap-3">
                          {project.icon && (
                            <img
                              src={project.icon}
                              alt=""
                              className="h-8 w-8 rounded-lg object-cover ring-1 ring-black/10 dark:ring-white/15"
                            />
                          )}
                          <h3
                            className={`font-display text-xl font-bold transition-all duration-300 sm:text-2xl ${
                              isSelected
                                ? 'text-[#9E7B2F] dark:text-[#D4AF37] translate-x-1 rtl:-translate-x-1'
                                : 'text-[#111113] dark:text-[#F5F5F2] group-hover:translate-x-1 rtl:group-hover:-translate-x-1'
                            }`}
                          >
                            {project.name[lang]}
                          </h3>
                        </div>
                        <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                          {project.summary[lang]}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="font-mono-code text-[10px] tracking-wider text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
                            {project.platform}
                          </span>
                          <span className="text-stone-300 dark:text-zinc-700">•</span>
                          {project.tech.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-black/[0.08] px-2.5 py-0.5 text-[10px] font-medium text-stone-600 dark:border-white/[0.09] dark:text-zinc-400"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.storeUrl && (
                            <a
                              href={project.storeUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full bg-[#9E7B2F]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#9E7B2F] transition hover:bg-[#9E7B2F] hover:text-white dark:bg-[#D4AF37]/15 dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#08080A]"
                            >
                              <ExternalLink className="h-2.5 w-2.5" />
                              <span>
                                {project.storeUrl.includes('apple.com')
                                  ? 'App Store'
                                  : project.storeUrl.includes('play.google.com')
                                    ? 'Google Play'
                                    : 'Live'}
                              </span>
                            </a>
                          )}
                          {project.webUrl && (
                            <a
                              href={project.webUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full border border-[#9E7B2F]/40 px-2.5 py-0.5 text-[10px] font-bold text-[#9E7B2F] transition hover:bg-[#9E7B2F] hover:text-white dark:border-[#D4AF37]/40 dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#08080A]"
                            >
                              <Globe className="h-2.5 w-2.5" />
                              <span>{lang === 'ar' ? 'الموقع' : 'Website'}</span>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full border border-black/15 px-2.5 py-0.5 text-[10px] font-semibold text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/15 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                            >
                              <GithubIcon className="h-2.5 w-2.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalProject(project);
                      }}
                      aria-label={t.projects.viewDetails}
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                        isSelected
                          ? 'border-[#9E7B2F] bg-[#9E7B2F] text-white dark:border-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#08080A]'
                          : 'border-black/10 text-stone-500 hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="luxury-card flex flex-col items-center rounded-[28px] p-7">
            <div className="flex w-full items-center justify-between border-b border-black/[0.06] pb-4 dark:border-white/[0.07]">
              <div>
                <p className="font-mono-code text-[10px] tracking-[0.2em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
                  {t.projects.previewing}
                </p>
                <p className="font-display mt-0.5 text-sm font-bold text-[#111113] dark:text-[#F5F5F2]">
                  {activeProject.name[lang]}
                </p>
              </div>
              <button
                onClick={() => setModalProject(activeProject)}
                className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3.5 py-1.5 text-[11px] font-semibold text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37] cursor-pointer"
              >
                <span>{t.projects.viewDetails}</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="mt-4">
              <PhoneStage3D activeProject={activeProject} lang={lang} />
            </div>

            {mostaqlUrl && (
              <a
                href={mostaqlUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 font-mono-code text-[11px] tracking-[0.14em] text-[#9E7B2F] uppercase transition hover:underline dark:text-[#D4AF37]"
              >
                <span>
                  {lang === 'ar'
                    ? 'شاهد معرض الأعمال الكامل على مستقل'
                    : 'VIEW FULL SHOWCASE ON MOSTAQL'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-black/10 bg-[#F7F6F2] p-7 shadow-2xl dark:border-white/10 dark:bg-[#111114] sm:p-9"
            >
              <button
                onClick={() => setModalProject(null)}
                aria-label={t.projects.modal.close}
                className="absolute top-6 end-6 flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-stone-600 transition hover:border-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono-code text-[11px] tracking-[0.2em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
                {modalProject.platform}
              </p>

              <h3 className="font-display mt-2 text-2xl font-bold text-[#111113] dark:text-[#F5F5F2] sm:text-3xl">
                {modalProject.name[lang]}
              </h3>

              {modalProject.screenshots?.length > 0 && (
                <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
                  {modalProject.screenshots.map((img, i) => (
                    <img
                      key={img}
                      src={img}
                      alt={`${modalProject.name[lang]} preview ${i + 1}`}
                      decoding="async"
                      className="h-52 w-auto shrink-0 rounded-2xl border border-black/10 object-cover dark:border-white/10"
                    />
                  ))}
                </div>
              )}

              <div className="mt-6 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                <h4 className="font-mono-code text-[11px] tracking-[0.18em] text-stone-500 uppercase dark:text-zinc-500">
                  {t.projects.modal.overview}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
                  {modalProject.summary[lang]}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono-code text-[11px] tracking-[0.18em] text-stone-500 uppercase dark:text-zinc-500">
                  {t.projects.modal.highlights}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {modalProject.highlights[lang].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B2F] dark:text-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono-code text-[11px] tracking-[0.18em] text-stone-500 uppercase dark:text-zinc-500">
                  {t.projects.modal.stack}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {modalProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-stone-700 dark:border-white/10 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-6 dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  {modalProject.githubUrl && (
                    <a
                      href={modalProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#9E7B2F] dark:text-zinc-400 dark:hover:text-[#D4AF37]"
                    >
                      <GithubIcon className="h-4 w-4" /> GitHub
                    </a>
                  )}
                  {modalProject.storeUrl && (
                    <a
                      href={modalProject.storeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7B2F] hover:underline dark:text-[#D4AF37]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {modalProject.storeUrl.includes('apple.com')
                        ? 'App Store'
                        : modalProject.storeUrl.includes('play.google.com')
                          ? 'Google Play'
                          : 'Store'}
                    </a>
                  )}
                  {modalProject.webUrl && (
                    <a
                      href={modalProject.webUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7B2F] hover:underline dark:text-[#D4AF37]"
                    >
                      <Globe className="h-4 w-4" />
                      {lang === 'ar' ? 'الموقع الإلكتروني' : 'Live Website'}
                    </a>
                  )}
                  {modalProject.mostaqlUrl && (
                    <a
                      href={modalProject.mostaqlUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#9E7B2F] dark:text-zinc-400 dark:hover:text-[#D4AF37]"
                    >
                      <ExternalLink className="h-4 w-4" /> Mostaql
                    </a>
                  )}
                </div>

                <a
                  href="#contact"
                  onClick={() => setModalProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111113] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F5F5F2] transition hover:bg-[#9E7B2F] dark:bg-[#D4AF37] dark:text-[#08080A] dark:hover:bg-[#E8D08B]"
                >
                  <span>{t.projects.modal.requestDemo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
