import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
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
  const [galleryOpen, setGalleryOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollTo, stop, start } = useLenis(scrollUnlocked);

  useEffect(() => {
    if (!scrollUnlocked || galleryOpen) {
      stop();
      return () => {
        if (scrollUnlocked && !galleryOpen) start();
      };
    }
    start();
    return undefined;
  }, [scrollUnlocked, galleryOpen, stop, start]);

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

  const handleOpenGallery = useCallback(() => {
    setGalleryOpen(true);
  }, []);

  const handleBackFromGallery = useCallback(() => {
    setGalleryOpen(false);
  }, []);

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

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={scrollTo}
          onLockScroll={stop}
          onUnlockScroll={start}
          ready={heroReady}
        />

        <main id="main-content" aria-hidden={galleryOpen}>
          <Hero onNavigate={scrollTo} ready={heroReady} />
          <About />
          <Projects />
          <Gallery onOpenArchive={handleOpenGallery} />
          <Experience />
          <Contact />
        </main>

        <Footer onNavigate={scrollTo} />

        <AnimatePresence>
          {galleryOpen && <FullGallery key="full-gallery" onBack={handleBackFromGallery} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
