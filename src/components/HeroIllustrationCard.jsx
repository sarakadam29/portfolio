import { motion } from 'framer-motion';
import {
  WashiTape,
  HeartSticker,
  FloppySticker,
  SparkleDoodle,
} from './Sticker';
import './HeroIllustrationCard.css';

export default function HeroIllustrationCard() {
  return (
    <motion.div
      className="hero-illus-wrap"
      initial={{ opacity: 0, y: 18, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 1.2 }}
      transition={{ duration: 0.45, delay: 0.16 }}
    >
      {/* Top-left HELLO! speech bubble sticker */}
      <div className="hero-illus__speech-tag" aria-hidden="true">
        <span>HELLO!</span>
      </div>

      {/* Top-right mini polaroid cutout */}
      <div className="hero-illus__polaroid" aria-hidden="true">
        <div className="hero-illus__polaroid-tape" />
        <div className="hero-illus__polaroid-screen">
          <svg viewBox="0 0 72 50" width="100%" height="100%">
            <rect width="72" height="50" fill="#23314F" />
            <circle cx="56" cy="12" r="5" fill="#F3C644" />
            <circle cx="14" cy="10" r="1.2" fill="#FFFDF7" />
            <circle cx="28" cy="16" r="1" fill="#FFFDF7" />
            <rect x="14" y="24" width="38" height="20" rx="2" fill="#E8EEF8" stroke="#111" strokeWidth="1.5" />
            <rect x="18" y="27" width="30" height="12" fill="#6C9AE8" />
          </svg>
        </div>
        <span className="hero-illus__polaroid-caption">CAMPUS LAB // 2AM</span>
      </div>

      {/* Sparkles & bottom-right stickers */}
      <SparkleDoodle size={24} color="#F3C644" className="hero-illus__sparkle-top" />
      <SparkleDoodle size={20} color="#FBF0BE" className="hero-illus__sparkle-mid" />
      <HeartSticker size={34} color="#E85A4F" className="hero-illus__heart" />
      <FloppySticker size={38} className="hero-illus__floppy" />

      {/* Main Code Window + Sticky Note (no outer border, no Dream Code Build) */}
      <div className="hero-illus-clean">
        <div className="hero-terminal-win">
          <WashiTape variant="kraft" className="hero-illus-card__tape-tl" />
          <WashiTape variant="blue-grid" className="hero-illus-card__tape-tr" />

          <div className="hero-terminal-bar">
            <span className="hero-terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="hero-terminal-title">sara.config.js</span>
          </div>

          <pre className="hero-terminal-code">
            <code>
              <span className="tok-kw">const</span>{' '}
              <span className="tok-var">sara</span> = {'{\n'}
              {'  '}degree: <span className="tok-str">&quot;B.Tech CS (AI &amp; ML)&quot;</span>,{'\n'}
              {'  '}campus: <span className="tok-str">&quot;SFIT • CGPA 9.27&quot;</span>,{'\n'}
              {'  '}focus: <span className="tok-str">&quot;AI &amp; Full-Stack Dev&quot;</span>,{'\n'}
              {'  '}stack: [<span className="tok-str">&quot;React&quot;</span>,{' '}
              <span className="tok-str">&quot;Python&quot;</span>,{' '}
              <span className="tok-str">&quot;AI/ML&quot;</span>],{'\n'}
              {'};'}
            </code>
          </pre>
        </div>

        <div className="hero-sticky hero-sticky--pink">
          <span className="hero-sticky__label">CURRENTLY INTO</span>
          <div className="hero-sticky__items">
            <span className="hero-sticky__item">• AI Automation</span>
            <span className="hero-sticky__item">• Full-Stack Web</span>
            <span className="hero-sticky__item">• Creative UI</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
