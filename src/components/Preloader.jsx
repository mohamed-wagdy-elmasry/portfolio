import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ lang }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf;
    let timer;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = setTimeout(() => setDone(true), 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#08080A] px-6 py-10 text-[#F5F5F2]"
        >
          <div className="flex w-full max-w-6xl items-center justify-between font-mono-code text-[11px] tracking-[0.22em] text-zinc-500 uppercase">
            <span>PORTFOLIO / 2026</span>
            <span>{isAr ? 'مطور تطبيقات FLUTTER' : 'FLUTTER DEVELOPER'}</span>
          </div>

          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-editorial italic text-3xl text-[#D4AF37] sm:text-4xl"
            >
              {isAr ? 'محمد وجدي المصري' : 'Mohamed Wagdy Elmasry'}
            </motion.p>
            <div className="mx-auto mt-5 h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div style={{ width: `${progress}%` }} className="h-full bg-[#D4AF37]" />
            </div>
          </div>

          <div className="font-mono-code text-xs tracking-[0.3em] text-zinc-400">
            {String(progress).padStart(2, '0')}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
