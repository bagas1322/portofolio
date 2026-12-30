import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import './FullGallery.css';

const EASE = [0.22, 1, 0.36, 1];

export default function FullGallery({ onBack, onResetScroll }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    onResetScroll?.();
  }, [onResetScroll]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <motion.div
      className="full-gallery"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.42, ease: EASE }}
    >
      <motion.div
        className="full-gallery__progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <motion.button
        type="button"
        className="full-gallery__back"
        onClick={onBack}
        aria-label="Back to portfolio"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.94 }}
      >
        <ChevronLeft size={20} strokeWidth={1.85} aria-hidden="true" />
        <span className="full-gallery__back-label">Back</span>
      </motion.button>

      <main className="full-gallery__container">
        <motion.header
          className="full-gallery__header"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
        >
          <h1 className="full-gallery__title">
            Design <strong>Archive</strong>
          </h1>
          <p className="full-gallery__count">{GALLERY_ITEMS.length} works</p>
        </motion.header>

        <ul className="full-gallery__grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.li
              key={item.title}
              className="archive-card"
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              whileTap={{ scale: 0.97 }}
              transition={{
                duration: 0.48,
                delay: (idx % 2) * 0.06,
                ease: EASE,
              }}
            >
              <div className="archive-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable="false"
                  className="archive-card__img"
                />
              </div>
              <div className="archive-card__meta">
                <span className="archive-card__title">{item.title}</span>
                <span className="archive-card__category">{item.category}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </main>
    </motion.div>
  );
}
