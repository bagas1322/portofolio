import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogo, ExternalLinkIcon, InteractIcon, LockIcon } from '../components/Icons';
import { WEBSITE_PROJECTS } from '../data/portfolioData';
import './Projects.css';

function MobileProjectPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.previewImage && !imgFailed) {
    return (
      <img
        src={project.previewImage}
        alt={`${project.title} preview`}
        className="mobile-preview__img"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mobile-preview__mock"
      aria-label={`Open ${project.title} live website`}
    >
      <div className="mobile-preview__mock-top">
        <span className="mono-label">{project.category}</span>
        <ExternalLinkIcon size={15} />
      </div>
      <div className="mobile-preview__mock-body">
        <span className="mobile-preview__mock-title">{project.title}</span>
        <span className="mono-label mobile-preview__mock-url">{project.urlLabel}</span>
      </div>
    </a>
  );
}

function ProjectRow({ project, isMobile }) {
  const [interactive, setInteractive] = useState(false);

  return (
    <motion.article
      className="project-row"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-row__media">
        <div className="browser-frame">
          <div className="browser-frame__bar">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="browser-frame__url mono-label"
              title={`Open ${project.url}`}
            >
              {project.urlLabel}
            </a>

            {!isMobile && (
              <button
                type="button"
                className={`browser-frame__toggle ${interactive ? 'is-live' : ''}`}
                onClick={() => setInteractive((prev) => !prev)}
                aria-pressed={interactive}
                title={interactive ? 'Lock preview' : 'Interact with live preview'}
              >
                {interactive ? <LockIcon size={12} /> : <InteractIcon size={12} />}
                <span>{interactive ? 'Lock' : 'Interact'}</span>
              </button>
            )}
          </div>

          <div className="browser-frame__viewport">
            {isMobile ? (
              <MobileProjectPreview project={project} />
            ) : (
              <>
                <iframe
                  key={`${project.id}-${interactive ? 'live' : 'view'}`}
                  src={project.url}
                  title={`${project.title} live website preview`}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  scrolling={interactive ? 'yes' : 'no'}
                  className={`browser-frame__iframe ${interactive ? 'is-interactive' : ''}`}
                />
                {!interactive && <div className="browser-frame__shield" aria-hidden="true" />}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="project-row__details">
        <span className="project-row__category">{project.category}</span>
        <h3 className="project-row__title">{project.title}</h3>
        <p className="project-row__description">{project.description}</p>

        <ul className="project-row__stack" aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <li key={tech.id} className="stack-chip" title={tech.label}>
              <BrandLogo name={tech.id} size={15} />
              <span>{tech.label}</span>
            </li>
          ))}
        </ul>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-row__link"
        >
          <span>Visit Website</span>
          <ExternalLinkIcon size={15} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [isMobile, setIsMobile] = useState(
    () => (typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false)
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section id="projects" className="editorial-section projects" aria-labelledby="projects-heading">
      <div className="projects__container">
        <header className="section-header">
          <h2 id="projects-heading" className="section-header__title">
            Selected <strong>Projects</strong>
          </h2>
          <p className="section-header__note">Web applications deployed on Vercel.</p>
        </header>

        <div className="projects__list">
          {WEBSITE_PROJECTS.map((project) => (
            <ProjectRow key={project.id} project={project} isMobile={isMobile} />
          ))}
        </div>
      </div>
    </section>
  );
}
