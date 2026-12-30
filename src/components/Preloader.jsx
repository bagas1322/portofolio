import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Preloader.css';

const WORD = 'Portofolio';
const LUXURY_EASE = [0.76, 0, 0.24, 1];
const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export default function Preloader({ onCurtainStart, onRevealHero, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 320 : 1400;
    const start = performance.now();
    let rafId = 0;
    const timers = [];

    const update = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(update);
      } else if (prefersReduced) {
        onCurtainStart?.();
        onRevealHero?.();
        timers.push(window.setTimeout(() => onComplete?.(), 120));
      } else {
        // Hold 0.2s at 100% while corner labels and hairline bar fade out.
        setPhase('holding');
        timers.push(
          window.setTimeout(() => {
            setPhase('exiting');
            onCurtainStart?.();

            // Overlap Hero entrance ~0.3s before the 0.8s curtain exit completes.
            timers.push(
              window.setTimeout(() => {
                onRevealHero?.();
              }, 480)
            );

            timers.push(
              window.setTimeout(() => {
                onComplete?.();
              }, 820)
            );
          }, 200)
        );
      }
    };

    rafId = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onCurtainStart, onRevealHero, onComplete]);

  const fadeChrome = phase === 'holding' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: isExiting ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 0.8, ease: LUXURY_EASE }}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress} percent`}
      style={{ willChange: 'transform, clip-path' }}
    >
      <div className="preloader__grain" aria-hidden="true" />
      <div className="preloader__inner">
        <motion.div
          className="preloader__top"
          animate={{ opacity: fadeChrome ? 0 : 1 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        >
          <span className="mono-label">Muhammad Rajib Zahir</span>
          <span className="mono-label">Bogor, ID</span>
        </motion.div>

        <div className="preloader__center">
          <motion.h1
            className="preloader__word"
            aria-label={WORD}
            animate={
              isExiting
                ? { y: -28, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }
                : { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            }
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
          >
            {WORD.split('').map((char, idx) => (
              <span key={`${char}-${idx}`} className="preloader__mask" aria-hidden="true">
                <motion.span
                  className="preloader__char"
                  initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            className="preloader__progress"
            animate={{ opacity: fadeChrome ? 0 : 1 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          >
            <div className="preloader__track" aria-hidden="true">
              <div
                className="preloader__bar"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
            <div className="preloader__meta">
              <span className="mono-label">Loading archive</span>
              <span className="preloader__count">{String(progress).padStart(3, '0')}%</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="preloader__bottom"
          animate={{ opacity: fadeChrome ? 0 : 1 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        >
          <span className="mono-label">PPLG / SMKN 1 Ciomas</span>
          <span className="mono-label">2026</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
