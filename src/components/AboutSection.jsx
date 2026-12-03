import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import {
  WashiTape,
  SparkleDoodle,
  HeartSticker,
} from './Sticker';
import './AboutSection.css';

function PaperclipDoodle({ className = '' }) {
  return (
    <svg
      width="28"
      height="48"
      viewBox="0 0 28 48"
      fill="none"
      className={`about-paperclip ${className}`}
      aria-hidden="true"
    >
      <path
        d="M9 14v19a5 5 0 0 0 10 0V11a7.5 7.5 0 0 0-15 0v22a9.5 9.5 0 0 0 19 0V16"
        stroke="#8B8780"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M9 14v19a5 5 0 0 0 10 0V11a7.5 7.5 0 0 0-15 0v22a9.5 9.5 0 0 0 19 0V16"
        stroke="#222"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

const SLIDE_LABELS = ['Intro', 'Education', 'Experience', 'Achievements'];

export default function AboutSection({ onSayHello }) {
  const { about } = PORTFOLIO_CONFIG;
  const stageRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedExpId, setSelectedExpId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 92%', 'start 22%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
    mass: 0.4,
  });

  const bubbleOpacity = useTransform(smoothProgress, [0.15, 0.88], [0, 1]);
  const bubbleY = useTransform(smoothProgress, [0.15, 0.92], [28, 0]);
  const bubbleScale = useTransform(smoothProgress, [0.15, 0.92], [0.95, 1]);

  const selectSlide = (idx) => {
    setSlideIndex(idx);
    if (idx !== 2) {
      setSelectedExpId(null);
    }
  };

  const handlePrev = () => {
    const nextIdx = slideIndex === 0 ? SLIDE_LABELS.length - 1 : slideIndex - 1;
    selectSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = slideIndex === SLIDE_LABELS.length - 1 ? 0 : slideIndex + 1;
    selectSlide(nextIdx);
  };

  const activeInternship =
    slideIndex === 2
      ? about.experience.find((exp) => exp.id === selectedExpId) || null
      : null;

  return (
    <section id="about" ref={stageRef} className="about-stage graph-paper-bg" aria-label="About Sara">
      <div className="about-stage__sticky">
        <div className="paper-scrap paper-scrap--pink about-scrap--tl" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--yellow about-scrap--bl" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--blue about-scrap--tr" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--pink about-scrap--br" aria-hidden="true" />

        <div id="about-settled" className="about-settled-anchor" />

        <div className="about-container">
          <div className="about-header-row">
            <div className="about-plaque">
              <span className="about-plaque__word about-plaque__word--coral">ABOUT</span>{' '}
              <span className="about-plaque__word about-plaque__word--blue">ME</span>
              <SparkleDoodle size={24} color="#F3C644" className="about-plaque__sparkle" />
            </div>

            <div className="about-slide-pills" role="tablist" aria-label="About me sections">
              {SLIDE_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === idx}
                  className={`about-slide-pill ${slideIndex === idx ? 'is-active' : ''}`}
                  onClick={() => selectSlide(idx)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Expands smoothly into a 2-column split when an internship is clicked */}
          <div
            className={`about-single-wrap ${
              activeInternship ? 'is-split' : ''
            }`}
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 250, damping: 26 }}
              className="about-bubble-wrap"
              style={
                isMobile
                  ? undefined
                  : {
                      opacity: bubbleOpacity,
                      y: bubbleY,
                      scale: bubbleScale,
                    }
              }
            >
              <div className={`about-bubble ${activeInternship ? 'is-minimized' : ''}`}>
                <WashiTape variant="kraft" className="about-bubble__tape-tl" />
                <WashiTape variant="kraft" className="about-bubble__tape-br" />
                <PaperclipDoodle className="about-bubble__clip-top" />
                <PaperclipDoodle className="about-bubble__clip-side" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="about-bubble__content"
                  >
                    {slideIndex === 0 && (
                      <>
                        <h2 className="about-bubble__title">
                          {about.introTitle}{' '}
                          <SparkleDoodle
                            size={20}
                            color="#F3C644"
                            className="about-bubble__inline-star"
                          />
                        </h2>
                        <p className="about-bubble__lead">{about.summary}</p>
                        <p className="about-bubble__sub">{about.subSummary}</p>
                        <ul className="about-bubble__list">
                          {about.interests.map((interest) => (
                            <li key={interest} className="about-bubble__list-item">
                              <span className="about-bullet-dot" aria-hidden="true">✦</span>
                              <span>{interest}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    {slideIndex === 1 && (
                      <>
                        <h2 className="about-bubble__title">EDUCATION &amp; ACADEMICS</h2>
                        <div className="about-entries">
                          {about.education.map((edu) => (
                            <div key={edu.institution} className="about-entry-card">
                              <div className="about-entry-card__top">
                                <strong>{edu.institution}</strong>
                                <span className="about-entry-badge">CGPA {edu.cgpa}</span>
                              </div>
                              <div className="about-entry-card__meta">
                                <span>{edu.degree}</span>
                                <span>{edu.period}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {slideIndex === 2 && (
                      <>
                        <div className="about-exp-head">
                          <h2 className="about-bubble__title">WORK EXPERIENCE</h2>
                          <span className="about-exp-hint">
                            {activeInternship ? 'Click to switch' : 'Click an internship for details →'}
                          </span>
                        </div>

                        <div className="about-entries">
                          {about.experience.map((exp) => {
                            const isSelected = selectedExpId === exp.id;
                            return (
                              <button
                                key={exp.id}
                                type="button"
                                className={`about-entry-card about-entry-card--clickable ${
                                  isSelected ? 'is-selected' : ''
                                }`}
                                onClick={() =>
                                  setSelectedExpId((prev) =>
                                    prev === exp.id ? null : exp.id
                                  )
                                }
                              >
                                <div className="about-entry-card__top">
                                  <strong>{exp.role}</strong>
                                  <span className="about-entry-badge">{exp.period}</span>
                                </div>
                                <div className="about-entry-card__meta">
                                  <span>{exp.company} • {exp.type}</span>
                                  <span className="about-entry-arrow">
                                    {isSelected ? 'OPENING ●' : 'DETAILS →'}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {slideIndex === 3 && (
                      <>
                        <h2 className="about-bubble__title">ACHIEVEMENTS &amp; ACTIVITIES</h2>
                        <div className="about-achievements-wrap">
                          {about.achievements
                            .filter((item) => item.detail)
                            .map((item) => (
                              <div key={item.title} className="about-entry-card">
                                <div className="about-entry-card__top">
                                  <strong>{item.title}</strong>
                                  {item.badge && (
                                    <span className="about-entry-badge">{item.badge}</span>
                                  )}
                                </div>
                                <p className="about-entry-card__detail">{item.detail}</p>
                              </div>
                            ))}

                          <ul className="about-bubble__list">
                            {about.achievements
                              .filter((item) => !item.detail)
                              .map((item) => (
                                <li key={item.title} className="about-bubble__list-item">
                                  <span className="about-bullet-dot" aria-hidden="true">★</span>
                                  <span>{item.title}</span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="about-bubble__footer">
                  <button
                    type="button"
                    className="scrap-btn"
                    onClick={onSayHello}
                  >
                    <span>SAY HELLO!</span>
                    <span aria-hidden="true">↗</span>
                  </button>

                  <div className="about-bubble__pager">
                    <span className="about-bubble__count">
                      {slideIndex + 1} / {SLIDE_LABELS.length}
                    </span>
                    <button
                      type="button"
                      className="about-pager-btn"
                      onClick={handlePrev}
                      aria-label="Previous about card"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="about-pager-btn"
                      onClick={handleNext}
                      aria-label="Next about card"
                    >
                      ›
                    </button>
                    <HeartSticker size={22} color="#F294A5" className="about-bubble__heart" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* SIDE INTERNSHIP DETAIL CARD (appears with animation when clicked) */}
            <AnimatePresence mode="wait">
              {activeInternship && (
                <motion.aside
                  key={activeInternship.id}
                  layout
                  initial={{ opacity: 0, x: 40, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 28, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="about-exp-detail-card"
                  aria-label={`${activeInternship.company} internship details`}
                >
                  <WashiTape variant="blue-grid" className="about-exp-detail__tape-tl" />
                  <WashiTape variant="pink-stripe" className="about-exp-detail__tape-tr" />

                  <div className="about-exp-detail__top">
                    <span className="about-exp-detail__tag">
                      {activeInternship.type} • {activeInternship.period}
                    </span>
                    <button
                      type="button"
                      className="about-exp-detail__close"
                      onClick={() => setSelectedExpId(null)}
                      aria-label="Close internship details"
                    >
                      ✕
                    </button>
                  </div>

                  <h3 className="about-exp-detail__role">{activeInternship.role}</h3>
                  <p className="about-exp-detail__company">{activeInternship.company}</p>

                  <ul className="about-exp-detail__bullets">
                    {activeInternship.highlights.map((bullet) => (
                      <li key={bullet} className="about-exp-detail__bullet">
                        <span className="about-bullet-dot" aria-hidden="true">✦</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
