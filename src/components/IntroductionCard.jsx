import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { WashiTape, StarburstPin } from './Sticker';
import './IntroductionCard.css';

function BulletIcon({ type }) {
  if (type === 'cap') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4L2 9l10 5 10-5-10-5Zm-6 7.2V16c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-4.8"
          stroke="#222"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#DCE9F5"
        />
      </svg>
    );
  }
  if (type === 'bolt') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z"
          fill="#F3C644"
          stroke="#222"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.5 4.5c2.8-.6 5.2-.2 5.2-.2s.4 2.4-.2 5.2c-.7 3-2.6 5.4-5.2 7.2l-3.6-3.6c1.8-2.6 4.2-4.5 7.2-5.2Z"
        fill="#F06D53"
        stroke="#222"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M10.7 13.1 7 16.8M5 19l2-2"
        stroke="#222"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WindowBadgeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="3.5"
        width="15"
        height="13"
        rx="1.5"
        fill="#FFFDF7"
        stroke="#222"
        strokeWidth="2"
      />
      <line x1="2.5" y1="7.5" x2="17.5" y2="7.5" stroke="#222" strokeWidth="1.8" />
    </svg>
  );
}

export default function IntroductionCard({ onExploreProjects, onExploreSara }) {
  const { hero, brand } = PORTFOLIO_CONFIG;

  return (
    <motion.article
      className="intro-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
    >
      {/* Washi tape corners */}
      <WashiTape variant="kraft" className="intro-card__tape-top" />
      <WashiTape variant="blue-grid" className="intro-card__tape-bottom" />

      {/* Left edge yellow starburst pins */}
      <StarburstPin size={32} className="intro-card__star-top" />
      <StarburstPin size={30} className="intro-card__star-mid" />

      <h2 className="intro-card__headline">{hero.introHeadline}</h2>

      <ul className="intro-card__bullets">
        {hero.introBullets.map((item) => (
          <li key={item.id} className="intro-card__bullet">
            <span className="intro-card__bullet-icon">
              <BulletIcon type={item.icon} />
            </span>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>

      <div className="intro-card__actions">
        {onExploreProjects ? (
          <button
            type="button"
            className="scrap-btn scrap-btn--coral"
            onClick={onExploreProjects}
          >
            <span>EXPLORE PROJECTS</span>
            <span aria-hidden="true">↗</span>
          </button>
        ) : (
          <Link to="/work" className="scrap-btn scrap-btn--coral">
            <span>EXPLORE PROJECTS</span>
            <span aria-hidden="true">↗</span>
          </Link>
        )}

        {onExploreSara ? (
          <button
            type="button"
            className="scrap-btn scrap-btn--mustard"
            onClick={onExploreSara}
          >
            <span>{brand.exploreButtonLabel}</span>
            <WindowBadgeIcon />
          </button>
        ) : (
          <Link to="/about" className="scrap-btn scrap-btn--mustard">
            <span>{brand.exploreButtonLabel}</span>
            <WindowBadgeIcon />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
