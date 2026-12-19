import { motion } from 'framer-motion';

export default function SkillsSection({ t }) {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
          04 / {t.skills.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
          {t.skills.title}
        </h2>
        <p className="mt-4 text-base text-stone-600 dark:text-zinc-400">
          {t.skills.subtitle}
        </p>
      </div>

      <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.08] dark:border-white/[0.08]">
        {t.skills.categories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="grid gap-4 py-7 md:grid-cols-12 md:items-center"
          >
            <div className="flex items-baseline gap-3 md:col-span-4">
              <span className="font-mono-code text-xs text-[#9E7B2F] dark:text-[#D4AF37]">
                0{idx + 1}
              </span>
              <h3 className="font-display text-lg font-bold text-[#111113] dark:text-[#F5F5F2]">
                {cat.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-8">
              {cat.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
