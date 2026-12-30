import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Gallery from './sections/Gallery';
import FullGallery from './sections/FullGallery';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import { useTheme } from './hooks/useTheme';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const [preloaderMounted, setPreloaderMounted] = useState(true);
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [view, setView] = useState('home');
  const { theme, toggleTheme } = useTheme();
  const { lenisRef, scrollTo, stop, start } = useLenis(scrollUnlocked);

  useEffect(() => {
    if (!scrollUnlocked) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [scrollUnlocked]);

  const handleCurtainStart = useCallback(() => {
    setScrollUnlocked(true);
  }, []);

  const handleRevealHero = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderMounted(false);
    setHeroReady(true);
    setScrollUnlocked(true);
  }, []);

  const resetScrollTop = useCallback(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [lenisRef]);

  const handleOpenGallery = useCallback(() => {
    resetScrollTop();
    setView('gallery');
  }, [resetScrollTop]);

  const handleBackFromGallery = useCallback(() => {
    setView('home');
    window.setTimeout(() => {
      const target = document.getElementById('gallery');
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { immediate: true, offset: 0 });
        } else {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }
    }, 80);
  }, [lenisRef]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {preloaderMounted && (
          <Preloader
            onCurtainStart={handleCurtainStart}
            onRevealHero={handleRevealHero}
            onComplete={handlePreloaderComplete}
          />
        )}

        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div
              key="home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Navbar
                theme={theme}
                onToggleTheme={toggleTheme}
                onNavigate={scrollTo}
                onLockScroll={stop}
                onUnlockScroll={start}
                ready={heroReady}
              />

              <main id="main-content">
                <Hero onNavigate={scrollTo} ready={heroReady} />
                <About />
                <Projects />
                <Gallery onOpenArchive={handleOpenGallery} />
                <Experience />
                <Contact />
              </main>

              <Footer onNavigate={scrollTo} />
            </motion.div>
          ) : (
            <FullGallery
              key="gallery-view"
              onBack={handleBackFromGallery}
              onResetScroll={resetScrollTop}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
