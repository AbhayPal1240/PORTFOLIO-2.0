import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { NAV_ITEMS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatchMeGame } from './components/CatchMeGame';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { LearningJourney } from './components/LearningJourney';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EducationTimeline } from './components/EducationTimeline';
import { TrainingSection } from './components/TrainingSection';
import { RecruiterExperience } from './components/RecruiterExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#E6ECF5] dark:bg-[#0E1525] text-slate-900 dark:text-[#F8FAFC] flex flex-col transition-colors duration-200">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#3B82F6] focus:text-white focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar activeSection={activeSection} />

          <main id="main-content" className="flex-1">
            <HeroSection />
            <CatchMeGame />
            <AboutSection />
            <SkillsSection />
            <LearningJourney />
            <ProjectsSection />
            <ExperienceTimeline />
            <EducationTimeline />
            <TrainingSection />
            <RecruiterExperience />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
