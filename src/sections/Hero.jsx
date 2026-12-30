import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownIcon } from '../components/Icons';
import { PROFILE } from '../data/portfolioData';
import { useWibClock } from '../hooks/useWibClock';
import './Hero.css';

const ENTRANCE_EASE = [0.22, 1, 0.36, 1];

const LINE_2_WORDS = [
  { word: 'Code,', emphasis: true },
  { word: 'design,', emphasis: true },
  { word: 'and', emphasis: false },
  { word: 'everything', emphasis: false },
  { word: 'in', emphasis: false },
  { word: 'between.', emphasis: false },
];

export default function Hero({ onNavigate, ready = true }) {
  const { time, date } = useWibClock();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  return (
    <section id="home" ref={heroRef} className="hero" aria-label="Introduction">
      <div className="container hero__inner">
        <motion.div
          className="hero__meta-row"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.65, delay: 0.08, ease: ENTRANCE_EASE }}
        >
          <p className="hero__meta-name">{PROFILE.fullName}</p>
          <p className="hero__clock mono-label" aria-live="off">
            {time} {PROFILE.timezoneLabel} · {date}
          </p>
        </motion.div>

        <motion.div
          className="hero__headline-wrap"
          style={{ y: headlineY, opacity: headlineOpacity }}
        >
          <h1 className="hero__headline">
            <span className="hero__line-mask">
              <motion.span
                className="hero__line-primary"
                initial={{ y: '110%', opacity: 0 }}
                animate={ready ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
                transition={{ duration: 0.8, ease: ENTRANCE_EASE }}
              >
                <span className="hero__greeting">Hi, I&apos;m </span>
                <strong className="hero__name">
                  Rajib
                  <motion.span
                    className="hero__period"
                    initial={{ scale: 0 }}
                    animate={ready ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.4, delay: 0.45, ease: ENTRANCE_EASE }}
                  >
                    .
                  </motion.span>
                </strong>
              </motion.span>
            </span>

            <span className="hero__line-secondary" aria-label="Code, design, and everything in between.">
              {LINE_2_WORDS.map((item, idx) => (
                <motion.span
                  key={item.word}
                  className={`hero__word ${item.emphasis ? 'is-emphasis' : ''}`}
                  aria-hidden="true"
                  initial={{ y: 18, opacity: 0 }}
                  animate={ready ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + idx * 0.055,
                    ease: ENTRANCE_EASE,
                  }}
                >
                  {item.word}
                </motion.span>
              ))}
            </span>
          </h1>
        </motion.div>

        <motion.div
          className="hero__bottom-grid"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.42, ease: ENTRANCE_EASE }}
        >
          <p className="hero__intro">XI PPLG Student at SMKN 1 Ciomas, Bogor, Indonesia.</p>

          <div className="hero__actions">
            <motion.a
              href="#projects"
              className="hero__cta hero__cta--primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#projects');
              }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#gallery"
              className="hero__cta hero__cta--secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#gallery');
              }}
            >
              Explore Gallery
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="hero__scroll-bar"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: ENTRANCE_EASE }}
        >
          <span className="mono-label">{PROFILE.location}</span>
          <a
            href="#about"
            className="hero__scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('#about');
            }}
          >
            <span>Scroll</span>
            <ArrowDownIcon size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
