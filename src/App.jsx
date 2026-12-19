import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import DeliveryPipeline from './components/DeliveryPipeline';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import JourneySection from './components/JourneySection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { CONTENT } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('portfolio_lang') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio_theme') || 'dark');

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  const t = CONTENT[lang];

  return (
    <MotionConfig reducedMotion="user">
      <Preloader lang={lang} />
      <div className="relative min-h-screen overflow-x-clip">
        <AmbientBackground />
        <Navbar lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} t={t} />
        <main>
          <HeroSection t={t} lang={lang} />
          <AboutSection t={t} lang={lang} />
          <ProjectsSection t={t} lang={lang} />
          <DeliveryPipeline t={t} />
          <SkillsSection t={t} />
          <JourneySection t={t} />
          <ReviewsSection t={t} lang={lang} />
          <ContactSection t={t} lang={lang} />
        </main>
        <Footer t={t} />
      </div>
    </MotionConfig>
  );
}
