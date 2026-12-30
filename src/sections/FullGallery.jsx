import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import './FullGallery.css';

const EASE = [0.22, 1, 0.36, 1];

export default function FullGallery({ onBack }) {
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
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <motion.button
        type="button"
        className="full-gallery__back"
        onClick={onBack}
        aria-label="Back to portfolio"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
      >
        <ChevronLeft size={20} strokeWidth={1.85} aria-hidden="true" />
        <span className="full-gallery__back-label">Back</span>
      </motion.button>

      <main className="full-gallery__container">
        <header className="full-gallery__header">
          <h1 className="full-gallery__title">
            Design <strong>Archive</strong>
          </h1>
          <p className="full-gallery__count">{GALLERY_ITEMS.length} works</p>
        </header>

        <motion.ul
          className="full-gallery__grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
          }}
        >
          {GALLERY_ITEMS.map((item) => (
            <motion.li
              key={item.title}
              className="archive-card"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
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
        </motion.ul>
      </main>
    </motion.div>
  );
}
