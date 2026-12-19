import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const MARQUEE_ITEMS_EN = [
  'FLUTTER ARCHITECTURE',
  'APP STORE & GOOGLE PLAY',
  'CODEMAGIC CI/CD',
  'CLEAN ARCHITECTURE & BLOC',
  'LARAVEL & FIREBASE',
  'UI/UX DESIGN (95% NTI)',
  'EGYPT & GULF CLIENTS',
];

const MARQUEE_ITEMS_AR = [
  'هندسة تطبيقات FLUTTER',
  'نشر APP STORE و GOOGLE PLAY',
  'أتمتة CODEMAGIC CI/CD',
  'CLEAN ARCHITECTURE و BLOC',
  'تكامل LARAVEL و FIREBASE',
  'تصميم UI/UX (تقدير 95%)',
  'عملاء مصر والخليج',
];

export default function HeroSection({ t, lang }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const isAr = lang === 'ar';
  const marqueeItems = isAr ? MARQUEE_ITEMS_AR : MARQUEE_ITEMS_EN;

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between pt-28 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-5 dark:border-white/[0.08]"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.14em] uppercase text-stone-600 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#D4AF37]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
            </span>
            <span>{t.hero.badge}</span>
          </div>

          <div className="font-mono-code text-[11px] tracking-[0.18em] text-stone-500 uppercase dark:text-zinc-500">
            {isAr ? 'المنصورة، مصر • عمل عن بُعد' : 'MANSOURA, EG • REMOTE WORLDWIDE'}
          </div>
        </motion.div>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]"
            >
              {isAr ? 'مطور تطبيقات Flutter' : 'FLUTTER DEVELOPER'}
            </motion.p>

            <div className="mt-4 py-1">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl lg:text-[60px]"
              >
                {isAr ? (
                  <>
                    محمد وجدي
                    <span className="font-editorial block font-normal italic text-[#9E7B2F] dark:text-[#D4AF37]">
                      المصري
                    </span>
                  </>
                ) : (
                  <>
                    Mohamed
                    <span className="font-editorial block text-5xl font-medium italic leading-[1.05] text-[#9E7B2F] dark:text-[#D4AF37] sm:text-6xl lg:text-[68px]">
                      Wagdy Elmasry
                    </span>
                  </>
                )}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 dark:text-zinc-400 sm:text-lg"
            >
              {t.hero.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#111113] px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F2] transition duration-300 hover:bg-[#9E7B2F] dark:bg-[#D4AF37] dark:text-[#08080A] dark:hover:bg-[#E8D08B]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#111113] transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/15 dark:text-[#F5F5F2] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>

              <div className="flex items-center gap-2 ms-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.4 }}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-7 dark:border-white/[0.08] sm:grid-cols-4"
            >
              {t.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-3xl font-semibold text-[#111113] dark:text-[#D4AF37] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-wide text-stone-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[390px]">
              <div className="pointer-events-none absolute -inset-3 rounded-[30px] border border-[#9E7B2F]/20 dark:border-[#D4AF37]/20" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#14171D] shadow-2xl shadow-black/35 ring-1 ring-[#9E7B2F]/20 dark:ring-[#D4AF37]/20">
                <motion.img
                  style={{ y: portraitY, scale: portraitScale }}
                  src={PROFILE.avatarUrl}
                  alt={t.hero.name}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/45 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div
        className="mt-16 overflow-hidden border-y border-black/[0.08] py-4 dark:border-white/[0.08]"
        dir="ltr"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-mono-code text-xs font-medium tracking-[0.22em] text-stone-600 uppercase dark:text-zinc-400">
                {item}
              </span>
              <span className="text-[#9E7B2F] dark:text-[#D4AF37]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
