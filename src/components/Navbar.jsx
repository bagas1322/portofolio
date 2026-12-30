import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GlassSurface from './GlassSurface';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({
  theme,
  onToggleTheme,
  onNavigate,
  onLockScroll,
  onUnlockScroll,
  ready = true,
}) {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      onUnlockScroll?.();
      return undefined;
    }

    onLockScroll?.();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      onUnlockScroll?.();
    };
  }, [menuOpen, onLockScroll, onUnlockScroll]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const wasOpen = menuOpen;
    setMenuOpen(false);
    if (wasOpen) {
      // Unlock Lenis and body overflow before triggering scroll to target section.
      onUnlockScroll?.();
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          if (onNavigate) {
            onNavigate(`#${id}`);
          } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 90);
    } else {
      onNavigate?.(`#${id}`);
    }
  };

  return (
    <>
      <motion.header
        className="site-nav"
        role="banner"
        initial={{ y: -24, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="site-nav__blur-bg" aria-hidden="true" />
        <div className="site-nav__inner container">
          <a
            href="#home"
            className="site-nav__brand"
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label={`${PROFILE.fullName}, back to top`}
          >
            <span className="site-nav__brand-name">Rajib</span>
          </a>

          <nav className="site-nav__desktop" aria-label="Primary navigation">
            <GlassSurface
              borderRadius={32}
              frost={12}
              refraction={1}
              tint="auto"
              adaptive={true}
              className="site-nav__glass-bar"
            >
              <ul className="site-nav__list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id} className="site-nav__item">
                      <a
                        href={`#${item.id}`}
                        className={`site-nav__link ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-pill"
                            className="site-nav__active-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="site-nav__link-text">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </GlassSurface>
          </nav>

          <div className="site-nav__controls">
            <GlassSurface
              as="button"
              type="button"
              borderRadius={32}
              frost={12}
              refraction={1}
              tint="auto"
              adaptive={true}
              interactive={true}
              className="site-nav__theme-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <motion.span
                key={theme}
                initial={{ rotate: -25, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="site-nav__icon-swap"
              >
                {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
              </motion.span>
            </GlassSurface>

            <GlassSurface
              as="button"
              type="button"
              borderRadius={32}
              frost={12}
              refraction={1}
              tint="auto"
              adaptive={true}
              interactive={true}
              className="site-nav__menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="site-nav__menu-label">Menu</span>
              {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </GlassSurface>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            className="mobile-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-overlay__top">
              <span className="mono-label">{PROFILE.displayName}</span>
              <button
                type="button"
                className="mobile-overlay__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <span className="mono-label">Close</span>
                <CloseIcon size={20} />
              </button>
            </div>

            <nav className="mobile-overlay__nav" aria-label="Mobile navigation">
              <ul>
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.34,
                        delay: 0.04 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mobile-overlay__item"
                    >
                      <a
                        href={`#${item.id}`}
                        className={`mobile-overlay__link ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                      >
                        <span className="mobile-overlay__label">{item.label}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-overlay__footer">
              <span className="mono-label">{PROFILE.location}</span>
              <button
                type="button"
                className="mobile-overlay__theme-toggle"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
                <span className="mono-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
