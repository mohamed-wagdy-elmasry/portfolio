import { motion } from 'framer-motion';
import { Star, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { REVIEWS } from '../data/portfolioData';

export default function ReviewsSection({ t, lang }) {
  const isAr = lang === 'ar';

  return (
    <section
      id="reviews"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
            06 / {t.reviews.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
            {t.reviews.title}
          </h2>
          <p className="mt-4 text-base text-stone-600 dark:text-zinc-400">
            {t.reviews.subtitle}
          </p>
        </div>

        {/* 5.0 Average Rating Pill */}
        <div className="luxury-card inline-flex shrink-0 items-center gap-3.5 rounded-full px-5 py-3">
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="border-s border-black/10 ps-3.5 dark:border-white/15">
            <p className="font-display text-sm font-bold leading-none text-[#111113] dark:text-[#F5F5F2]">
              5.0 / 5.0
            </p>
            <p className="mt-0.5 text-[10px] font-medium text-stone-500 dark:text-zinc-400">
              {isAr ? 'مستقل وخمسات' : 'Mostaql & Khamsat'}
            </p>
          </div>
        </div>
      </div>

      {/* 2x2 Verified Reviews Grid */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {REVIEWS.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="luxury-card group flex flex-col justify-between rounded-[24px] p-6 sm:p-7 transition hover:border-[#9E7B2F]/45 dark:hover:border-[#D4AF37]/45"
          >
            <div>
              {/* Top Row: Stars + Platform Badge */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#9E7B2F]/35 px-3 py-1 text-[10px] font-semibold text-[#9E7B2F] dark:border-[#D4AF37]/35 dark:text-[#D4AF37]">
                  <BadgeCheck className="h-3 w-3" />
                  <span>{review.platform[lang]}</span>
                </span>
              </div>

              {/* Clean Review Quote */}
              <p className="mt-5 text-base leading-relaxed text-[#111113] dark:text-[#F5F5F2]">
                {review.quote[lang]}
              </p>
            </div>

            {/* Footer: Client + Project + Verify Link */}
            <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-black/[0.08] pt-5 dark:border-white/[0.08]">
              <div>
                <p className="font-display text-sm font-bold text-[#111113] dark:text-[#F5F5F2]">
                  {review.client[lang]}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-zinc-400">
                  {review.project[lang]}
                </p>
              </div>

              <a
                href={review.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-mono-code text-[10px] font-semibold tracking-[0.1em] text-[#9E7B2F] uppercase transition hover:underline dark:text-[#D4AF37]"
              >
                <span>{t.reviews.verifiedLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
