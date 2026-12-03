import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import IntroductionCard from '../components/IntroductionCard';
import HeroIllustrationCard from '../components/HeroIllustrationCard';
import AboutSection from '../components/AboutSection';
import WorkArchiveSection from '../components/WorkArchiveSection';
import ConnectDesktopSection from '../components/ConnectDesktopSection';
import './HomePage.css';

function ScrapbookMarquee() {
  const items = [
    'AI & ML ENGINEERING',
    'FULL-STACK DEVELOPMENT',
    'AI AUTOMATION',
    'CREATIVE UI & INTERACTIVE WEB',
    'HACKATHONS & OPEN SOURCE',
  ];

  return (
    <div className="scrap-marquee" aria-hidden="true">
      <div className="scrap-marquee__track">
        {[...items, ...items, ...items].map((text, idx) => (
          <span key={`${text}-${idx}`} className="scrap-marquee__item">
            <span className="scrap-marquee__star">✦</span>
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HomePage({ initialSection = null }) {
  const scrollToId = (id, block = 'center') => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block });
    }
  };

  useEffect(() => {
    if (initialSection === 'about') {
      const timer = setTimeout(() => scrollToId('about', 'start'), 120);
      return () => clearTimeout(timer);
    }
    if (initialSection === 'work') {
      const timer = setTimeout(() => scrollToId('work', 'start'), 120);
      return () => clearTimeout(timer);
    }
    if (initialSection === 'contact') {
      const timer = setTimeout(() => scrollToId('contact', 'start'), 120);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [initialSection]);

  return (
    <div className="portfolio-flow">
      {/* SECTION 1: HOMEPAGE HERO & INTRO */}
      <main id="home" className="home-page graph-paper-bg">
        <div className="paper-scrap paper-scrap--blue home-scrap--tl" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--tan home-scrap--bl" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--pink home-scrap--tr" aria-hidden="true" />
        <div className="paper-scrap paper-scrap--yellow home-scrap--br" aria-hidden="true" />

        <div className="home-page__container">
          <HeroSection />

          <section className="home-intro-grid" aria-label="Introduction and illustration">
            <IntroductionCard
              onExploreProjects={() => scrollToId('work', 'start')}
              onExploreSara={() => scrollToId('about', 'start')}
            />
            <HeroIllustrationCard />
          </section>

          <div className="home-scroll-cue">
            <button
              type="button"
              className="home-scroll-cue__btn"
              onClick={() => scrollToId('about', 'start')}
            >
              <span>SCROLL TO EXPLORE</span>
              <svg width="20" height="22" viewBox="0 0 24 26" fill="none" aria-hidden="true">
                <path
                  d="M12 3v18m0 0-5.5-5.5M12 21l5.5-5.5"
                  stroke="#222"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* TRANSITION RIBBON (inspired by reference video 00:00-00:01) */}
      <ScrapbookMarquee />

      {/* SECTION 2: MORE ABOUT ME (scroll-triggered portrait glide + speech-bubble reveal) */}
      <AboutSection onSayHello={() => scrollToId('contact', 'start')} />

      {/* SECTION 3: WORK ARCHIVE */}
      <WorkArchiveSection />

      {/* SECTION 4: CONNECT ME — RETRO WINDOWS XP COMPUTER */}
      <ConnectDesktopSection
        onNavigateSection={(id) =>
          scrollToId(id === 'about-settled' ? 'about' : id, 'start')
        }
      />
    </div>
  );
}
