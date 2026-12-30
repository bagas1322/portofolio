import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogo } from '../components/Icons';
import { SKILLS } from '../data/portfolioData';
import './About.css';

export default function About() {
  const [isPixel, setIsPixel] = useState(false);

  const togglePortrait = () => {
    setIsPixel((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePortrait();
    }
  };

  return (
    <section id="about" className="editorial-section about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__layout">
          <motion.div
            className={`about__photo-wrap ${isPixel ? 'is-pixel' : ''}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPixel(true)}
            onMouseLeave={() => setIsPixel(false)}
            onClick={togglePortrait}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-pressed={isPixel}
            aria-label={isPixel ? 'Show original portrait photo' : 'Transform portrait into pixel art'}
          >
            <img
              src="/assets/about/image_bd0882.jpg"
              alt="Muhammad Rajib Zahir portrait"
              className="about__photo about__photo--real"
              loading="lazy"
              draggable="false"
            />
            <img
              src="/assets/about/image_bc9404.jpg"
              alt="Muhammad Rajib Zahir pixel art portrait"
              className="about__photo about__photo--pixel"
              loading="lazy"
              draggable="false"
            />
            <span className="about__photo-hint" aria-hidden="true">
              {isPixel ? 'Original' : 'Tap to transform'}
            </span>
          </motion.div>

          <div className="about__content">
            <motion.div
              className="about__heading-group"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 id="about-heading" className="about__heading">
                <strong>Muhammad Rajib Zahir</strong>{' '}
                <span className="about__nickname">(Rajib / Jib)</span>
              </h2>
            </motion.div>

            <motion.div
              className="about__bio"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                Born June 20, 2010 (16 years old in 2026) and based in Villa Ciomas Indah, Bogor.
                Currently a Grade 11 Software Engineering &amp; Game Development (PPLG) student at
                SMKN 1 Ciomas.
              </p>
              <p>
                Active in OSIS SMKN 1 Ciomas across two terms, serving as{' '}
                <strong>Head of KSIT</strong> in Grade 10 and <strong>Member of KSIT</strong> in
                Grade 11. Passionate about web development and graphic design, with 2 to 3 years of
                experience in Canva and actively advancing UI/UX skills in Figma.
              </p>
            </motion.div>

            <div className="about__stack">
              <h3 className="about__stack-label">Stack &amp; Tools</h3>
              <ul className="stack-pills" aria-label="Stack and tools">
                {SKILLS.map((skill, idx) => (
                  <motion.li
                    key={skill.id}
                    className="stack-pill"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.16 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="stack-pill__logo">
                      <BrandLogo name={skill.id} size={18} />
                    </span>
                    <span className="stack-pill__name">{skill.name}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
