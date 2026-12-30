import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubLogo,
  InstagramLogo,
  WhatsAppLogo,
} from '../components/Icons';
import { CONTACTS, PROFILE } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyWhatsApp = useCallback(async () => {
    const number = CONTACTS.whatsapp.numberDisplay;
    try {
      await navigator.clipboard.writeText(number);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = number;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <section id="contact" className="editorial-section editorial-section--tinted contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="contact-heading" className="section-header__title">
            Get in <strong>Touch</strong>
          </h2>
          <p className="section-header__note">{PROFILE.availability}</p>
        </header>

        <motion.div
          className="contact-grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={CONTACTS.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-row"
          >
            <div className="contact-row__left">
              <span className="contact-row__icon">
                <InstagramLogo size={20} />
              </span>
              <div className="contact-row__text">
                <span className="mono-label">{CONTACTS.instagram.label}</span>
                <span className="contact-row__value">{CONTACTS.instagram.handle}</span>
              </div>
            </div>
            <span className="contact-row__action">
              <span>Visit</span>
              <ExternalLinkIcon size={15} />
            </span>
          </a>

          <a
            href={CONTACTS.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-row"
          >
            <div className="contact-row__left">
              <span className="contact-row__icon">
                <GitHubLogo size={20} />
              </span>
              <div className="contact-row__text">
                <span className="mono-label">{CONTACTS.github.label}</span>
                <span className="contact-row__value">{CONTACTS.github.handle}</span>
              </div>
            </div>
            <span className="contact-row__action">
              <span>Visit</span>
              <ExternalLinkIcon size={15} />
            </span>
          </a>

          <div className="contact-row contact-row--whatsapp">
            <div className="contact-row__left">
              <span className="contact-row__icon">
                <WhatsAppLogo size={20} />
              </span>
              <div className="contact-row__text">
                <span className="mono-label">{CONTACTS.whatsapp.label}</span>
                <span className="contact-row__value">{CONTACTS.whatsapp.numberDisplay}</span>
              </div>
            </div>

            <div className="contact-row__buttons">
              <button
                type="button"
                className={`contact-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyWhatsApp}
                aria-live="polite"
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <a
                href={CONTACTS.whatsapp.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn--primary"
              >
                <span>WhatsApp</span>
                <ExternalLinkIcon size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
