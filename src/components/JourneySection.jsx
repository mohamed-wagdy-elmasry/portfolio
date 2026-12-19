import { motion } from 'framer-motion';

export default function JourneySection({ t }) {
  return (
    <section
      id="journey"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div>
        <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
          05 / {t.journey.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
          {t.journey.title}
        </h2>
      </div>

      <div className="mt-14">
        <p className="font-mono-code text-[11px] tracking-[0.2em] text-stone-500 uppercase dark:text-zinc-500">
          {t.journey.workTitle}
        </p>

        <div className="mt-4 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
          {t.journey.work.map((job) => (
            <motion.div
              key={job.role}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="grid gap-6 py-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono-code text-xs text-[#9E7B2F] dark:text-[#D4AF37]">
                  {job.period}
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-[#111113] dark:text-[#F5F5F2]">
                  {job.role}
                </h3>
                <p className="mt-1 text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {job.company}
                </p>
              </div>

              <ul className="space-y-3 lg:col-span-8">
                {job.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm leading-relaxed text-stone-600 dark:text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <p className="font-mono-code text-[11px] tracking-[0.2em] text-stone-500 uppercase dark:text-zinc-500">
          {t.journey.eduTitle}
        </p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {t.journey.education.map((edu, idx) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="luxury-card flex flex-col justify-between rounded-[24px] p-6 transition hover:border-[#9E7B2F]/40 dark:hover:border-[#D4AF37]/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] text-stone-500 dark:text-zinc-500">
                    {edu.period}
                  </span>
                  <span className="rounded-full border border-[#9E7B2F]/35 px-2.5 py-0.5 text-[10px] font-semibold text-[#9E7B2F] dark:border-[#D4AF37]/35 dark:text-[#D4AF37]">
                    {edu.badge}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-base font-bold text-[#111113] dark:text-[#F5F5F2]">
                  {edu.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-stone-500 dark:text-zinc-400">
                  {edu.org}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
