import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';

const OPTIONS = [
  { id: 1, en: 'Apple Bento', ar: '1. ستايل Apple' },
  { id: 2, en: 'Modern Pro', ar: '2. مودرن احترافي' },
  { id: 3, en: 'App Spotlight', ar: '3. عرض تفاعلي' },
];

export default function DesignSwitcher({ activeDesign, setActiveDesign, lang }) {
  const isAr = lang === 'ar';

  const handleSelect = (id) => {
    setActiveDesign(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-max max-w-[95vw] -translate-x-1/2">
      <div className="flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white/90 p-1.5 shadow-2xl shadow-black/20 backdrop-blur-xl dark:border-white/15 dark:bg-[#121318]/90">
        <span className="hidden sm:inline-flex items-center gap-1.5 ps-3 pe-2 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
          <Palette className="h-3.5 w-3.5" />
          <span>{isAr ? 'اختر الشكل:' : 'Design:'}</span>
        </span>

        {OPTIONS.map((opt) => {
          const isActive = activeDesign === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              className={`relative rounded-full px-3.5 py-2 text-[11px] font-semibold whitespace-nowrap transition cursor-pointer sm:px-4 sm:text-xs ${
                isActive
                  ? 'text-white dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeDesignPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white"
                />
              )}
              <span className="relative z-10">{isAr ? opt.ar : `${opt.id}. ${opt.en}`}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
