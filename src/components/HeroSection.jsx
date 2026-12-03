import { motion } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import {
  OvalBadgeSticker,
  SmileySticker,
  SparkleDoodle,
} from './Sticker';
import './HeroSection.css';

// Alternating zine paper cutout styles matching the uploaded reference
const CUTOUT_STYLES = [
  { bg: '#C6F444', fg: '#FF4CA2', rot: -6, y: 2, clip: 0 },
  { bg: '#FF4CA2', fg: '#1A1A1A', rot: 4, y: -2, clip: 1 },
  { bg: '#FBF3E0', fg: '#FF4CA2', rot: -3, y: 3, clip: 2 },
  { bg: '#FF4CA2', fg: '#1A1A1A', rot: 5, y: -1, clip: 3 },
  { bg: '#FBF3E0', fg: '#1A1A1A', rot: -4, y: 1, clip: 0 },
  { bg: '#C6F444', fg: '#1A1A1A', rot: 6, y: -2, clip: 1 },
  { bg: '#FBF3E0', fg: '#FF4CA2', rot: -5, y: 2, clip: 2 },
  { bg: '#FF4CA2', fg: '#1A1A1A', rot: 3, y: -1, clip: 3 },
  { bg: '#C6F444', fg: '#FF4CA2', rot: -4, y: 1, clip: 0 },
  { bg: '#FBF3E0', fg: '#1A1A1A', rot: 5, y: -2, clip: 2 },
  { bg: '#FF4CA2', fg: '#1A1A1A', rot: -5, y: 2, clip: 1 },
  { bg: '#C6F444', fg: '#1A1A1A', rot: 4, y: -1, clip: 3 },
  { bg: '#FBF3E0', fg: '#FF4CA2', rot: -3, y: 2, clip: 0 },
];

function CutoutWord({ text, startOffset = 0 }) {
  return (
    <span className="cutout-word">
      {text.split('').map((char, idx) => {
        const styleDef = CUTOUT_STYLES[(startOffset + idx) % CUTOUT_STYLES.length];
        return (
          <span
            key={`${char}-${idx}`}
            className={`cutout-letter cutout-letter--clip-${styleDef.clip}`}
            style={{
              '--cutout-bg': styleDef.bg,
              '--cutout-fg': styleDef.fg,
              '--cutout-rot': `${styleDef.rot}deg`,
              '--cutout-y': `${styleDef.y}px`,
            }}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}

export default function HeroSection() {
  const { hero, brand } = PORTFOLIO_CONFIG;

  return (
    <section className="hero-section" aria-label="Hero introduction">
      {/* Center Cutout Zine Headline & Banner */}
      <motion.div
        className="hero-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <h1 className="hero-title" aria-label={`HELLO, I'M ${brand.heroName}`}>
          <CutoutWord text="HELLO," startOffset={0} />
          <CutoutWord text="I'M" startOffset={6} />
          <CutoutWord text={brand.heroName} startOffset={9} />
        </h1>

        <div className="hero-subtitle-pill">{hero.subtitleBanner}</div>
      </motion.div>

      {/* Right Sticker Cluster */}
      <motion.div
        className="hero-stickers-right"
        initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut', delay: 0.06 }}
      >
        <div className="hero-sticker hero-sticker--sparkle-lg">
          <SparkleDoodle size={32} color="#FBF0BE" />
        </div>
        <div className="hero-sticker hero-sticker--sparkle-sm">
          <SparkleDoodle size={20} color="#F3C644" />
        </div>
        <div className="hero-sticker hero-sticker--smiley">
          <SmileySticker size={46} />
        </div>
        <div className="hero-sticker hero-sticker--right-oval">
          <OvalBadgeSticker text={hero.stickers.rightOvalBadge} variant="peach" />
        </div>
      </motion.div>
    </section>
  );
}
