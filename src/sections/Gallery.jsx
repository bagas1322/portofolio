import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import './Gallery.css';

const PREVIEW_ITEMS = GALLERY_ITEMS.slice(0, 4);

function getInitialMobile() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 767px)').matches;
}

function PosterImage({ item }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const fileName = String(item.image || '').split('/').pop();
    return (
      <div className="poster-card__placeholder" aria-label={item.title}>
        <span className="poster-card__placeholder-title">{item.title}</span>
        <span className="mono-label poster-card__placeholder-file">{fileName}</span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.title}
      loading="lazy"
      draggable="false"
      className="poster-card__img"
      onError={() => setFailed(true)}
    />
  );
}

export default function Gallery({ onOpenArchive }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [isMobile, setIsMobile] = useState(getInitialMobile);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncMode = () => setIsMobile(mq.matches);
    syncMode();
    mq.addEventListener('change', syncMode);
    return () => mq.removeEventListener('change', syncMode);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setScrollDistance(0);
      if (viewportRef.current) {
        viewportRef.current.scrollLeft = 0;
      }
      return undefined;
    }

    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const dist = Math.max(0, track.scrollWidth - window.innerWidth + 64);
      setScrollDistance(dist);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    mass: 0.35,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -scrollDistance]);

  const sectionStyle =
    !isMobile && scrollDistance > 0
      ? { height: `calc(100dvh + ${Math.max(scrollDistance, 520)}px)` }
      : undefined;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="gallery-scroll editorial-section--tinted"
      style={sectionStyle}
      aria-labelledby="gallery-heading"
    >
      <div className="gallery-scroll__sticky">
        <div className="container gallery-scroll__header">
          <div className="gallery-scroll__title-group">
            <h2 id="gallery-heading" className="section-header__title">
              Selected <strong>Gallery</strong>
            </h2>
            <p className="gallery-scroll__hint">
              {isMobile ? 'Swipe to preview' : 'Scroll to glide across'}
            </p>
          </div>

          <motion.button
            type="button"
            className="gallery-see-all"
            onClick={onOpenArchive}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>See All ({GALLERY_ITEMS.length})</span>
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </motion.button>
        </div>

        <div
          ref={viewportRef}
          className={`gallery-scroll__viewport ${isMobile ? 'is-mobile' : ''}`}
        >
          <motion.ul
            ref={trackRef}
            className="gallery-track"
            style={isMobile ? { x: 0 } : { x }}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {PREVIEW_ITEMS.map((item, idx) => {
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              return (
                <li
                  key={item.title}
                  className={`poster-card ${isDimmed ? 'is-dimmed' : ''}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  tabIndex={0}
                >
                  <div className="poster-card__media">
                    <PosterImage item={item} />
                  </div>
                  <div className="poster-card__meta">
                    <span className="poster-card__title">{item.title}</span>
                    <span className="poster-card__category">{item.category}</span>
                  </div>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {!isMobile && (
          <div className="container gallery-scroll__progress-wrap" aria-hidden="true">
            <div className="gallery-scroll__progress-track">
              <motion.div
                className="gallery-scroll__progress-bar"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
