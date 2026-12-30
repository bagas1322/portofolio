import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDownIcon } from '../components/Icons';
import { EXPERIENCES } from '../data/portfolioData';
import './Experience.css';

function TimelineItem({ exp, index }) {
  const isLeft = index % 2 === 0;
  const [open, setOpen] = useState(false);

  return (
    <motion.li
      className={`exp-item ${isLeft ? 'exp-item--left' : 'exp-item--right'}`}
      initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="exp-item__dot"
        aria-hidden="true"
        initial={{ scale: 0.85, opacity: 0.55 }}
        whileInView={{ scale: 1.15, opacity: 1 }}
        viewport={{ once: false, amount: 0.45 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="exp-item__card">
        <span className="exp-item__period">{exp.period}</span>
        <h3 className="exp-item__role">{exp.role}</h3>
        <p className="exp-item__org">{exp.organization}</p>
        <p className="exp-item__summary">{exp.summary}</p>

        {exp.proof && (
          <div className="exp-item__proof-wrap">
            <button
              type="button"
              className="exp-proof-btn"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls={`exp-proof-${exp.id}`}
            >
              <span>{open ? 'Hide Proof' : 'View Proof'}</span>
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.22 }}
                className="exp-proof-btn__icon"
              >
                <ChevronDownIcon size={14} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`exp-proof-${exp.id}`}
                  className="exp-proof-panel"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="exp-proof-panel__inner">
                    <span className="exp-proof-panel__label">{exp.proof.label}</span>
                    {exp.proof.note && <p className="exp-proof-panel__note">{exp.proof.note}</p>}
                    {exp.proof.images?.length > 0 && (
                      <div className="exp-proof-gallery">
                        {exp.proof.images.map((img) => (
                          <div key={img.src} className="exp-proof-gallery__item">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className="exp-proof-gallery__img"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.li>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="editorial-section experience" aria-labelledby="experience-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="experience-heading" className="section-header__title">
            Experience &amp; <strong>Awards</strong>
          </h2>
          <p className="section-header__note">Student council, design work, and esports.</p>
        </header>

        <div ref={timelineRef} className="exp-timeline">
          <div className="exp-timeline__track" aria-hidden="true">
            <motion.div className="exp-timeline__fill" style={{ scaleY: smoothScaleY }} />
          </div>

          <ol className="exp-timeline__list">
            {EXPERIENCES.map((exp, idx) => (
              <TimelineItem key={exp.id} exp={exp} index={idx} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
