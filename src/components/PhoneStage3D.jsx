import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Wifi,
  BatteryCharging,
  Signal,
  Car,
  MapPin,
  Play,
  Pause,
  Calendar,
  Bell,
  ShieldCheck,
  Lock,
  Unlock,
  Utensils,
  Flame,
  ShoppingBag,
  Tag,
  CheckCircle2,
  Tv,
  Download,
  Star,
} from 'lucide-react';

function AppScreen({ projectId, lang }) {
  const [gateOpen, setGateOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [cartCount, setCartCount] = useState(2);
  const [selectedCar, setSelectedCar] = useState(0);

  const isAr = lang === 'ar';

  switch (projectId) {
    case 'drent': {
      const cars = [
        { name: 'Toyota Camry 2026', price: isAr ? '185 ر.س/يوم' : '185 SAR/day', tag: 'Riyadh' },
        { name: 'Hyundai Elantra', price: isAr ? '140 ر.س/يوم' : '140 SAR/day', tag: 'Jeddah' },
      ];
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-slate-900 via-slate-950 to-cyan-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-cyan-300 font-semibold">DRent • KSA</p>
                <h4 className="text-sm font-bold">{isAr ? 'احجز سيارتك الآن' : 'Find Your Ride'}</h4>
              </div>
              <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] text-cyan-300 border border-cyan-400/30">
                KYC Ready
              </span>
            </div>

            <div className="mt-3 flex gap-1.5">
              {['SUV', 'Sedan', 'Luxury'].map((f, i) => (
                <button
                  key={f}
                  onClick={() => setSelectedCar(i % 2)}
                  className={`rounded-lg px-2.5 py-1 text-[10px] font-medium transition cursor-pointer ${
                    selectedCar === i % 2
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <motion.div
              key={selectedCar}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-3"
            >
              <div className="flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
                <Car className="h-10 w-10 text-cyan-300" />
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold">{cars[selectedCar].name}</p>
                  <p className="flex items-center gap-1 text-[10px] text-slate-400">
                    <MapPin className="h-2.5 w-2.5 text-cyan-400" />
                    {cars[selectedCar].tag} Branch
                  </p>
                </div>
                <span className="text-[11px] font-bold text-cyan-300">
                  {cars[selectedCar].price}
                </span>
              </div>
            </motion.div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-xl bg-emerald-500/15 px-3 py-2 text-[10px] text-emerald-300 border border-emerald-500/25">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                {isAr ? 'التحقق بالهوية KYC مكتمل' : 'Camera KYC Verified'}
              </span>
              <span>✓</span>
            </div>
            <div className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2 text-center text-xs font-bold text-white shadow-lg shadow-cyan-500/25">
              {isAr ? 'تأكيد الحجز الفوري' : 'Instant Booking'}
            </div>
          </div>
        </div>
      );
    }

    case 'player90':
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-[#110822] via-[#0c0718] to-slate-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs font-bold text-fuchsia-300">
                <Tv className="h-3.5 w-3.5" /> 90 Player
              </span>
              <span className="rounded-md bg-violet-500/25 px-2 py-0.5 text-[9px] text-violet-200">
                iOS • tvOS
              </span>
            </div>

            {/* Video Player Card */}
            <div className="relative mt-3 overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-900/60 to-fuchsia-900/40 p-3">
              <div className="flex h-24 flex-col items-center justify-center">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white transition hover:scale-105 cursor-pointer"
                >
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
                <p className="mt-2 text-[10px] text-violet-200">
                  {playing ? (isAr ? 'قيد التشغيل • HD' : 'Now Playing • 4K HDR') : 'Paused'}
                </p>
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  animate={{ width: playing ? ['35%', '82%', '35%'] : '45%' }}
                  transition={{ duration: 8, repeat: Infinity }}
                  className="h-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                />
              </div>
            </div>

            {/* EPG Guide */}
            <div className="mt-3 space-y-1.5">
              <p className="text-[10px] font-semibold text-slate-400">
                {isAr ? 'دليل القنوات EPG' : 'LIVE EPG GUIDE'}
              </p>
              {[
                { ch: 'Cinema HD', time: '20:00', active: true },
                { ch: 'Sports 4K', time: '21:30', active: false },
              ].map((item) => (
                <div
                  key={item.ch}
                  className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-[10px] ${
                    item.active
                      ? 'bg-violet-500/20 border border-violet-400/30 text-white'
                      : 'bg-white/5 text-slate-300'
                  }`}
                >
                  <span className="font-semibold">{item.ch}</span>
                  <span className="text-violet-300">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-[10px] text-slate-300">
            <span className="flex items-center gap-1">
              <Download className="h-3 w-3 text-fuchsia-400" />
              {isAr ? 'التحميل أوفلاين متاح' : 'Offline Downloads'}
            </span>
            <span className="text-fuchsia-300 font-semibold">CC • AR/EN</span>
          </div>
        </div>
      );

    case 'met-schedule':
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-emerald-950 via-slate-950 to-slate-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-emerald-300 font-semibold">MET BIS • Offline</p>
                <h4 className="text-sm font-bold">{isAr ? 'جدول اليوم' : "Today's Classes"}</h4>
              </div>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                <Bell className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Attendance Ring Summary */}
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3">
              <div>
                <p className="text-[10px] text-emerald-200">
                  {isAr ? 'نسبة الحضور' : 'Attendance Rate'}
                </p>
                <p className="text-lg font-extrabold text-emerald-300">94%</p>
              </div>
              <Calendar className="h-8 w-8 text-emerald-400/80" />
            </div>

            <div className="mt-3 space-y-2">
              {[
                { course: 'Software Eng.', time: '09:00 AM', hall: 'Hall 3' },
                { course: 'DBMS Lab', time: '11:30 AM', hall: 'Lab B' },
                { course: 'Systems Analysis', time: '02:00 PM', hall: 'Hall 1' },
              ].map((c, idx) => (
                <div
                  key={c.course}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 border border-white/5"
                >
                  <div>
                    <p className="text-[11px] font-bold">{c.course}</p>
                    <p className="text-[9px] text-slate-400">
                      {c.time} • {c.hall}
                    </p>
                  </div>
                  <CheckCircle2
                    className={`h-4 w-4 ${idx === 0 ? 'text-emerald-400' : 'text-slate-600'}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/15 py-2 text-center text-[10px] font-semibold text-emerald-300 border border-emerald-400/20">
            {isAr ? 'تنبيه محلي قبل كل محاضرة بـ 15 دقيقة' : 'Local Reminder • 15m Before Class'}
          </div>
        </div>
      );

    case 'aswako':
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-amber-950/80 via-slate-950 to-slate-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Tag className="h-3.5 w-3.5" /> Aswako
              </span>
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9px] text-amber-200">
                Flutter + Laravel
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { title: 'iPhone 16 Pro', price: '$950', cat: 'Tech' },
                { title: 'Apartment 140m', price: '$65K', cat: 'Real Estate' },
                { title: 'MacBook M4', price: '$1,450', cat: 'Laptops' },
                { title: 'Kia Sportage', price: '$22K', cat: 'Motors' },
              ].map((ad) => (
                <div
                  key={ad.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-2.5"
                >
                  <span className="text-[8px] uppercase tracking-wider text-amber-300">
                    {ad.cat}
                  </span>
                  <p className="mt-1 text-[10px] font-bold truncate">{ad.title}</p>
                  <p className="mt-1 text-xs font-extrabold text-amber-400">{ad.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-amber-400/25 bg-amber-500/15 px-3 py-2 text-center text-[10px] font-semibold text-amber-200">
            {isAr ? 'مزامنة فورية مع لوحة تحكم Laravel' : 'Live Sync • Laravel Admin Panel'}
          </div>
        </div>
      );

    case 'darwaza':
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-sky-950 via-slate-950 to-indigo-950 p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-sky-300 font-semibold">Darwaza Pro</p>
              <h4 className="text-sm font-bold">{isAr ? 'بوابة ذكية' : 'Smart Gate Access'}</h4>
            </div>
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 text-[9px] text-sky-300">
              Codemagic CI/CD
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-4">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setGateOpen((o) => !o)}
              className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 transition-all cursor-pointer ${
                gateOpen
                  ? 'border-emerald-400 bg-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.4)]'
                  : 'border-sky-400 bg-sky-500/15 shadow-[0_0_35px_rgba(14,165,233,0.3)]'
              }`}
            >
              {gateOpen ? (
                <Unlock className="h-9 w-9 text-emerald-300" />
              ) : (
                <Lock className="h-9 w-9 text-sky-300" />
              )}
              <span className="mt-1.5 text-[10px] font-bold">
                {gateOpen ? (isAr ? 'مفتوحة' : 'UNLOCKED') : isAr ? 'اضغط للفتح' : 'TAP TO OPEN'}
              </span>
            </motion.button>
            <p className="mt-3 text-[10px] text-slate-400">
              {isAr ? 'جرب الضغط على الزر بالداخل' : 'Tap the smart lock to test'}
            </p>
          </div>

          <div className="rounded-xl bg-white/5 px-3 py-2 text-center text-[10px] text-sky-200 border border-white/10">
            TestFlight Beta ✓ • App Store Release ✓
          </div>
        </div>
      );

    case 'hungry':
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-rose-950/80 via-slate-950 to-slate-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-rose-300">
                <Utensils className="h-3.5 w-3.5" /> Hungry
              </span>
              <span className="flex items-center gap-1 rounded-full bg-rose-500/25 px-2 py-0.5 text-[10px] font-bold text-rose-200">
                <ShoppingBag className="h-3 w-3" /> {cartCount}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {[
                { name: 'Smash Double Burger', price: '$11.50', rating: '4.9' },
                { name: 'Truffle Fries Box', price: '$6.20', rating: '4.8' },
              ].map((meal) => (
                <div
                  key={meal.name}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2.5"
                >
                  <div>
                    <p className="text-[11px] font-bold">{meal.name}</p>
                    <p className="flex items-center gap-1 text-[10px] text-amber-300">
                      <Star className="h-2.5 w-2.5 fill-amber-300" /> {meal.rating} •{' '}
                      <span className="text-rose-300 font-semibold">{meal.price}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => setCartCount((c) => c + 1)}
                    className="rounded-lg bg-rose-500 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-rose-400 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-r from-rose-500 to-red-600 py-2 text-center text-xs font-bold shadow-lg shadow-rose-500/20">
            {isAr ? `إتمام الطلب (${cartCount})` : `Checkout (${cartCount} items)`}
          </div>
        </div>
      );

    case 'smart-recipe':
    default:
      return (
        <div className="flex h-full flex-col justify-between bg-gradient-to-b from-lime-950/70 via-slate-950 to-slate-950 p-4 text-white">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-lime-300">
                <Flame className="h-3.5 w-3.5" /> Smart Recipe
              </span>
              <span className="rounded-md bg-lime-500/20 px-2 py-0.5 text-[9px] text-lime-200">
                MVVM • Dio
              </span>
            </div>

            <div className="mt-3 rounded-2xl border border-lime-400/20 bg-white/5 p-3">
              <span className="text-[9px] font-semibold uppercase text-lime-300">
                25 MIN • HEALTHY
              </span>
              <h5 className="mt-1 text-xs font-bold">Mediterranean Grilled Salmon</h5>
              <div className="mt-2 flex gap-1.5">
                {['420 kcal', 'High Protein', 'Cached'].map((b) => (
                  <span
                    key={b}
                    className="rounded-md bg-lime-500/15 px-1.5 py-0.5 text-[9px] text-lime-200"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5">
              {['Avocado Quinoa Bowl', 'Garlic Herb Pasta'].map((r) => (
                <div
                  key={r}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-[10px]"
                >
                  <span>{r}</span>
                  <span className="text-lime-300">15m</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-lime-500/15 py-2 text-center text-[10px] font-semibold text-lime-300 border border-lime-400/20">
            Dio HTTP Layer • Adaptive iOS & Android
          </div>
        </div>
      );
  }
}

export default function PhoneStage3D({ activeProject, lang }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});
  const screenshots = activeProject.screenshots || [];
  const hasRealShots = screenshots.length > 0;
  const currentSrc = hasRealShots ? screenshots[slideIdx] : null;
  const isLoaded = currentSrc ? Boolean(loadedMap[currentSrc]) : true;

  useEffect(() => {
    setSlideIdx(0);
  }, [activeProject.id]);

  const markLoaded = (src) => {
    setLoadedMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % screenshots.length);
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [14, -14]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-16, 16]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1100 }}
      className="relative flex items-center justify-center py-4 select-none"
    >
      {/* Subtle warm champagne halo behind titanium phone */}
      <motion.div
        key={activeProject.id}
        initial={{ opacity: 0.2, scale: 0.92 }}
        animate={{ opacity: 0.45, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#D4AF37]/20 blur-[95px]"
      />

      {/* 3D Tilting Titanium iPhone Chassis */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-[460px] w-[242px] rounded-[44px] border-[6px] border-[#26262A] bg-[#0B0B0D] p-2 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7)] ring-1 ring-[#D4AF37]/25"
      >
        {/* Side hardware buttons */}
        <div className="absolute -left-[8px] top-24 h-10 w-[3px] rounded-l bg-slate-600" />
        <div className="absolute -left-[8px] top-36 h-10 w-[3px] rounded-l bg-slate-600" />
        <div className="absolute -right-[8px] top-28 h-14 w-[3px] rounded-r bg-slate-600" />

        {/* Screen container */}
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px] bg-slate-950">
          {/* Status bar + Dynamic Island */}
          <div className="relative z-20 flex items-center justify-between bg-slate-950/90 px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <div className="h-4 w-16 rounded-full bg-black ring-1 ring-white/10" />
            <div className="flex items-center gap-1 text-slate-300">
              <Signal className="h-2.5 w-2.5" />
              <Wifi className="h-2.5 w-2.5" />
              <BatteryCharging className="h-3 w-3 text-emerald-400" />
            </div>
          </div>

          {/* Live App Screen or Real Project Screenshot Carousel */}
          <div className="relative flex-1 overflow-hidden bg-[#08080A]">
            {hasRealShots && !isLoaded && (
              <div className="pointer-events-none absolute inset-0 z-10 animate-pulse bg-gradient-to-b from-zinc-900 via-zinc-800/80 to-zinc-900" />
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeProject.id}-${slideIdx}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="h-full w-full"
              >
                {hasRealShots ? (
                  <div className="flex h-full w-full items-center justify-center bg-[#08080A]">
                    <img
                      src={currentSrc}
                      alt={`${activeProject.name[lang]} screen ${slideIdx + 1}`}
                      loading="eager"
                      decoding="async"
                      onLoad={() => markLoaded(currentSrc)}
                      ref={(el) => {
                        if (el && el.complete && currentSrc) markLoaded(currentSrc);
                      }}
                      className={
                        activeProject.landscape
                          ? 'w-full h-auto object-contain px-1'
                          : 'h-full w-full object-cover object-top'
                      }
                    />
                  </div>
                ) : (
                  <AppScreen projectId={activeProject.id} lang={lang} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Real Screenshot Navigation Arrows */}
            {screenshots.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  aria-label="Previous screen"
                  className="absolute left-1.5 top-1/2 z-20 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next screen"
                  className="absolute right-1.5 top-1/2 z-20 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          {/* Home Indicator */}
          <div className="flex justify-center bg-slate-950 py-1.5">
            <div className="h-1 w-24 rounded-full bg-white/30" />
          </div>
        </div>

        {/* Floating App Badge on Phone */}
        <motion.div
          style={{ transform: 'translateZ(35px)' }}
          className="luxury-card absolute -bottom-4 -right-5 rounded-2xl px-3.5 py-2 shadow-xl"
        >
          <p className="font-mono-code text-[9px] font-semibold tracking-wider text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
            {activeProject.platform}
          </p>
          <p className="text-xs font-bold text-[#111113] dark:text-[#F5F5F2]">
            {activeProject.name[lang].split('–')[0].trim()}
          </p>
        </motion.div>
      </motion.div>

      {/* Pagination Dots Below Phone when multiple screenshots exist */}
      {screenshots.length > 1 && (
        <div className="absolute -bottom-3 flex items-center gap-1.5">
          {screenshots.map((src, i) => (
            <button
              key={src}
              onClick={() => setSlideIdx(i)}
              aria-label={`Screen ${i + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === slideIdx
                  ? 'w-5 bg-[#D4AF37]'
                  : 'w-1.5 bg-stone-400/50 hover:bg-[#D4AF37]/60 dark:bg-zinc-600'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
