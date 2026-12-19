import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useScroll } from 'framer-motion';

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 28 });

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Ultra-thin Champagne Gold Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 inset-x-0 z-[60] h-[2px] bg-gradient-to-r from-[#9E7B2F] via-[#D4AF37] to-[#E8D08B]"
      />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 right-1/4 h-[520px] w-[520px] rounded-full bg-[#D4AF37]/[0.06] blur-[150px] dark:bg-[#D4AF37]/[0.07]" />
        <div className="absolute bottom-0 -left-40 h-[480px] w-[480px] rounded-full bg-slate-500/[0.06] blur-[150px] dark:bg-slate-400/[0.05]" />

        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="hidden md:block fixed top-0 left-0 h-[440px] w-[440px] rounded-full bg-radial from-[#D4AF37]/[0.07] via-transparent to-transparent blur-2xl dark:from-[#D4AF37]/[0.08]"
        />

        <div className="film-grain absolute inset-0 opacity-[0.03] dark:opacity-[0.045]" />
      </div>
    </>
  );
}
