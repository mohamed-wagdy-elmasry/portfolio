import { motion } from 'framer-motion';

export default function AboutSection({ t, lang }) {
  const isAr = lang === 'ar';

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
            01 / {t.about.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#111113] dark:text-[#F5F5F2] sm:text-4xl">
            {t.about.title}
          </h2>
          <div className="mt-6 h-[1px] w-16 bg-[#D4AF37]/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-8"
        >
          <p className="font-editorial text-2xl leading-snug text-[#111113] dark:text-[#F5F5F2] sm:text-3xl">
            {isAr
              ? '«أجمع بين نظافة الهندسة البرمجية وحسّ تصميم UI/UX لأحوّل أفكار العملاء إلى تطبيقات حقيقية منشورة على App Store و Google Play.»'
              : '“Bridging Clean Architecture with UI/UX sensibility to turn ambitious ideas into polished apps shipped on the App Store & Google Play.”'}
          </p>

          <p className="mt-6 text-base leading-relaxed text-stone-600 dark:text-zinc-400">
            {t.about.description}
          </p>

          <div className="mt-10 grid gap-6 border-t border-black/[0.08] pt-8 dark:border-white/[0.08] sm:grid-cols-3">
            {t.about.highlights.map((item, idx) => (
              <div key={item.title}>
                <span className="font-mono-code text-[11px] text-[#9E7B2F] dark:text-[#D4AF37]">
                  0{idx + 1}
                </span>
                <h3 className="font-display mt-2 text-sm font-bold text-[#111113] dark:text-[#F5F5F2]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
