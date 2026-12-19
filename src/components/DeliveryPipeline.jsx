import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DeliveryPipeline({ t }) {
  const [activeIdx, setActiveIdx] = useState(3);
  const stages = t.pipeline.stages;
  const activeStage = stages[activeIdx];

  return (
    <section
      id="pipeline"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div className="max-w-3xl">
        <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
          03 / {t.pipeline.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
          {t.pipeline.title}
        </h2>
        <p className="mt-4 text-base text-stone-600 dark:text-zinc-400">
          {t.pipeline.subtitle}
        </p>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-black/[0.08] bg-black/[0.08] dark:border-white/[0.08] dark:bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-5">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveIdx(idx)}
              className={`relative flex flex-col justify-between p-6 text-start transition cursor-pointer ${
                isActive
                  ? 'bg-[#111113] text-[#F5F5F2] dark:bg-[#17171C]'
                  : 'bg-[#F7F6F2] text-[#111113] hover:bg-white dark:bg-[#0B0B0E] dark:text-[#F5F5F2] dark:hover:bg-[#121216]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="pipelineGoldLine"
                  className="absolute top-0 inset-x-0 h-[2px] bg-[#D4AF37]"
                />
              )}

              <span
                className={`font-mono-code text-xs ${
                  isActive ? 'text-[#D4AF37]' : 'text-stone-400 dark:text-zinc-600'
                }`}
              >
                {stage.step}
              </span>

              <div className="mt-8">
                <h3 className="font-display text-sm font-bold">{stage.title}</h3>
                <p
                  className={`mt-1 text-[11px] ${
                    isActive ? 'text-zinc-300' : 'text-stone-500 dark:text-zinc-500'
                  }`}
                >
                  {stage.short}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="luxury-card mt-6 flex flex-col justify-between gap-6 rounded-[24px] p-7 sm:flex-row sm:items-center"
        >
          <div className="max-w-2xl">
            <p className="font-mono-code text-[11px] tracking-[0.2em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
              STAGE {activeStage.step} — {activeStage.short}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-zinc-300">
              {activeStage.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeStage.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#9E7B2F]/30 px-3.5 py-1.5 text-xs font-medium text-[#9E7B2F] dark:border-[#D4AF37]/30 dark:text-[#D4AF37]"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
