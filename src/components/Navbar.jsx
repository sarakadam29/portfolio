import { NavLink, Link } from 'react-router-dom';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import './Navbar.css';

function BrandWordmark() {
  return (
    <span className="navbar-brand-wordmark" aria-label={PORTFOLIO_CONFIG.brand.logoText}>
      <span className="brand-char brand-char--coral">S</span>
      <span className="brand-char brand-char--mustard">A</span>
      <span className="brand-char brand-char--coral">R</span>
      <span className="brand-char brand-char--mustard">A</span>
      <span className="brand-char brand-char--cream">.DEV</span>
    </span>
  );
}

function BlossomIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="navbar-collab-icon"
    >
      <circle cx="12" cy="6.5" r="3" fill="#F7DCE2" stroke="#222" strokeWidth="1.8" />
      <circle cx="17.2" cy="10.2" r="3" fill="#F7DCE2" stroke="#222" strokeWidth="1.8" />
      <circle cx="15.2" cy="16.5" r="3" fill="#F7DCE2" stroke="#222" strokeWidth="1.8" />
      <circle cx="8.8" cy="16.5" r="3" fill="#F7DCE2" stroke="#222" strokeWidth="1.8" />
      <circle cx="6.8" cy="10.2" r="3" fill="#F7DCE2" stroke="#222" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.6" fill="#F3C644" stroke="#222" strokeWidth="1.8" />
    </svg>
  );
}

export default function Navbar() {
  const scrollIfPresent = (id, block = 'start') => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block });
      }
    }, 60);
  };

  return (
    <header className="scrap-navbar">
      <div className="scrap-navbar__inner">
        <Link
          to="/"
          className="scrap-navbar__logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <BrandWordmark />
        </Link>

        <nav className="scrap-navbar__links" aria-label="Primary navigation">
          <NavLink
            to="/about"
            onClick={() => scrollIfPresent('about', 'start')}
            className={({ isActive }) =>
              `scrap-navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            ABOUT
          </NavLink>
          <NavLink
            to="/work"
            onClick={() => scrollIfPresent('work', 'start')}
            className={({ isActive }) =>
              `scrap-navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            WORK
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => scrollIfPresent('contact', 'start')}
            className={({ isActive }) =>
              `scrap-navbar__link ${isActive ? 'is-active' : ''}`
            }
          >
            CONTACT
          </NavLink>
        </nav>

        <Link
          to="/contact"
          onClick={() => scrollIfPresent('contact', 'start')}
          className="scrap-navbar__cta"
        >
          <span>OPEN TO COLLAB</span>
          <BlossomIcon />
        </Link>
      </div>
    </header>
  );
}
