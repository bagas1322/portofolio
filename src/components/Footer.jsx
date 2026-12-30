import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { GitHubLogo, InstagramLogo, WhatsAppLogo } from './Icons';
import { CONTACTS, NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { useWibClock } from '../hooks/useWibClock';
import './Footer.css';

const MARQUEE_ITEMS = [
  'Web Development',
  'Graphic Design',
  'SMKN 1 Ciomas',
  'Bogor, Indonesia',
  'Open for Collaborations',
];

function SparkMark() {
  return (
    <svg
      className="footer-marquee__mark"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
    </svg>
  );
}

export default function Footer({ onNavigate }) {
  const { time } = useWibClock();

  const handleBackToTop = () => {
    if (onNavigate) {
      onNavigate('#home', { offset: 0 });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (e, id) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(`#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="inverted-footer" role="contentinfo">
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} className="footer-marquee__group">
              {MARQUEE_ITEMS.map((text) => (
                <span key={`${dup}-${text}`} className="footer-marquee__item">
                  <span>{text}</span>
                  <SparkMark />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container inverted-footer__inner">
        <motion.div
          className="inverted-footer__grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inverted-footer__brand">
            <p className="inverted-footer__eyebrow">Let&apos;s build something clean.</p>
            <p className="inverted-footer__wordmark">Rajib.</p>

            <div className="inverted-footer__status">
              <span className="inverted-footer__chip">
                <MapPin size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span className="inverted-footer__chip">
                <Clock size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{time} WIB</span>
              </span>
            </div>
          </div>

          <nav className="inverted-footer__col" aria-label="Footer navigation">
            <h3 className="inverted-footer__col-title">Navigation</h3>
            <ul className="inverted-footer__nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inverted-footer__nav-link"
                    onClick={(e) => handleNav(e, item.id)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="inverted-footer__col inverted-footer__col--social">
            <h3 className="inverted-footer__col-title">Connect</h3>
            <ul className="inverted-footer__social-list">
              <li>
                <a
                  href={CONTACTS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inverted-footer__social-link"
                >
                  <InstagramLogo size={18} />
                  <span>{CONTACTS.instagram.handle}</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inverted-footer__social-link"
                >
                  <GitHubLogo size={18} />
                  <span>{CONTACTS.github.handle}</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.whatsapp.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inverted-footer__social-link"
                >
                  <WhatsAppLogo size={18} />
                  <span>{CONTACTS.whatsapp.numberDisplay}</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </a>
              </li>
            </ul>

            <motion.button
              type="button"
              className="inverted-footer__top-btn"
              onClick={handleBackToTop}
              aria-label="Back to top"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Back to Top</span>
              <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>

        <div className="inverted-footer__bottom">
          <span>© 2026 {PROFILE.fullName}</span>
          <span>Designed &amp; built with React, Vite &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
