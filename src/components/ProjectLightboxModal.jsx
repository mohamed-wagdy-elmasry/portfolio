import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

function getStoreLabel(url, isAr) {
  if (!url) return '';
  if (url.includes('apple.com')) return isAr ? 'افتح على App Store' : 'Open on App Store';
  if (url.includes('play.google.com')) return isAr ? 'افتح على Google Play' : 'Open on Google Play';
  return isAr ? 'عرض التطبيق' : 'View Live';
}

export default function ProjectLightboxModal({ project, onClose, lang, t }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const isAr = lang === 'ar';

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const shots = project?.screenshots || [];
  const hasShots = shots.length > 0;

  const prevShot = () => setActiveSlide((p) => (p - 1 + shots.length) % shots.length);
  const nextShot = () => setActiveSlide((p) => (p + 1) % shots.length);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-white/10 dark:bg-[#111216] dark:text-zinc-100"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-zinc-200/80 bg-white/90 px-6 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#111216]/90 sm:px-8">
              <div className="flex items-center gap-3.5 min-w-0">
                {project.icon ? (
                  <img
                    src={project.icon}
                    alt={project.name[lang]}
                    className="h-11 w-11 shrink-0 rounded-2xl object-cover ring-1 ring-black/10 dark:ring-white/15"
                  />
                ) : (
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} text-sm font-bold text-white`}
                  >
                    {project.name.en.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-mono-code text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {project.platform}
                  </p>
                  <h3 className="font-display truncate text-lg font-bold sm:text-xl">
                    {project.name[lang]}
                  </h3>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label={t.projects.modal.close}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200 dark:border-white/10 dark:bg-white/10 dark:text-zinc-300 dark:hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* Interactive Screenshot Stage */}
              {hasShots && (
                <div className="mb-8">
                  <div className="relative flex min-h-[300px] sm:min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 p-4 dark:border-white/10 dark:bg-[#090A0E]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={shots[activeSlide]}
                        src={shots[activeSlide]}
                        alt={`${project.name[lang]} screenshot ${activeSlide + 1}`}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.22 }}
                        className={
                          project.landscape
                            ? 'max-h-[360px] w-full rounded-xl object-contain shadow-xl'
                            : 'max-h-[380px] w-auto rounded-2xl object-contain shadow-2xl ring-1 ring-black/10 dark:ring-white/10'
                        }
                      />
                    </AnimatePresence>

                    {shots.length > 1 && (
                      <>
                        <button
                          onClick={prevShot}
                          aria-label="Previous screenshot"
                          className="absolute start-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg transition hover:scale-105 dark:bg-zinc-900/90 dark:text-white cursor-pointer"
                        >
                          {isAr ? (
                            <ChevronRight className="h-5 w-5" />
                          ) : (
                            <ChevronLeft className="h-5 w-5" />
                          )}
                        </button>
                        <button
                          onClick={nextShot}
                          aria-label="Next screenshot"
                          className="absolute end-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-lg transition hover:scale-105 dark:bg-zinc-900/90 dark:text-white cursor-pointer"
                        >
                          {isAr ? (
                            <ChevronLeft className="h-5 w-5" />
                          ) : (
                            <ChevronRight className="h-5 w-5" />
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Clickable Thumbnail Strip */}
                  {shots.length > 1 && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {shots.map((src, i) => (
                        <button
                          key={src}
                          onClick={() => setActiveSlide(i)}
                          className={`relative shrink-0 overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                            i === activeSlide
                              ? 'border-zinc-900 opacity-100 dark:border-white'
                              : 'border-transparent opacity-60 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={src}
                            alt={`Thumb ${i + 1}`}
                            className={
                              project.landscape
                                ? 'h-14 w-24 object-cover'
                                : 'h-16 w-12 object-cover object-top'
                            }
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Content Grid */}
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h4 className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {t.projects.modal.overview}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {project.summary[lang]}
                  </p>

                  <h4 className="font-mono-code mt-6 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {t.projects.modal.highlights}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights[lang].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                    <h4 className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {t.projects.modal.stack}
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5 border-t border-zinc-200 pt-5 dark:border-white/10">
                      {project.storeUrl && (
                        <a
                          href={project.storeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{getStoreLabel(project.storeUrl, isAr)}</span>
                        </a>
                      )}

                      {project.mostaqlUrl && (
                        <a
                          href={project.mostaqlUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{isAr ? 'شاهد على مستقل' : 'View on Mostaql'}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}

                      <a
                        href={`${PROFILE.whatsappUrl}?text=${encodeURIComponent(
                          isAr
                            ? `أهلاً محمد، مهتم بتنفيذ تطبيق مشابه لـ ${project.name.ar}`
                            : `Hi Mohamed, I'd like to discuss a project similar to ${project.name.en}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{isAr ? 'اطلب تطبيق مشابه' : 'Build a Similar App'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
