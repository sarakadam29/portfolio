import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import ExplorerWindow from './ExplorerWindow';
import { HeartSticker, SparkleDoodle } from './Sticker';
import './ConnectDesktopSection.css';

function BlissFallbackSvg() {
  return (
    <svg
      viewBox="0 0 1000 560"
      preserveAspectRatio="xMidYMid slice"
      className="xp-wallpaper-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="xpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E66D0" />
          <stop offset="55%" stopColor="#63A8F2" />
          <stop offset="100%" stopColor="#B8DCFA" />
        </linearGradient>
        <linearGradient id="xpHillBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8BD438" />
          <stop offset="100%" stopColor="#4F9D1B" />
        </linearGradient>
        <linearGradient id="xpHillFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#75C829" />
          <stop offset="100%" stopColor="#3B8211" />
        </linearGradient>
      </defs>
      <rect width="1000" height="560" fill="url(#xpSky)" />
      {/* Fluffy XP clouds */}
      <g fill="#FFFFFF" opacity="0.9">
        <ellipse cx="180" cy="110" rx="90" ry="26" />
        <ellipse cx="220" cy="94" rx="58" ry="28" />
        <ellipse cx="480" cy="82" rx="115" ry="24" />
        <ellipse cx="530" cy="68" rx="68" ry="24" />
        <ellipse cx="810" cy="126" rx="105" ry="28" />
        <ellipse cx="770" cy="108" rx="64" ry="26" />
      </g>
      {/* Rolling green hills */}
      <path d="M-20 355 Q270 230 610 315 T1020 320 L1020 560 L-20 560 Z" fill="url(#xpHillBack)" />
      <path d="M-20 425 Q350 320 710 385 T1020 390 L1020 560 L-20 560 Z" fill="url(#xpHillFront)" />
    </svg>
  );
}

function DesktopFolderIcon({ open = false }) {
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M5 13C5 10.8 6.8 9 9 9h10.5l3.2 3.8H39c2.2 0 4 1.8 4 4v20c0 2.2-1.8 4-4 4H9c-2.2 0-4-1.8-4-4V13Z"
        fill="#F6C84C"
        stroke="#8C6710"
        strokeWidth="2"
      />
      {open && (
        <rect x="11" y="14" width="26" height="14" rx="1.5" fill="#FFFFFF" stroke="#8C6710" strokeWidth="1.4" />
      )}
      <path
        d="M5 18.5h38v18.2c0 2.2-1.8 4-4 4H9c-2.2 0-4-1.8-4-4V18.5Z"
        fill="#FFD86B"
        stroke="#8C6710"
        strokeWidth="2"
      />
    </svg>
  );
}

function MyComputerIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="7" y="8" width="34" height="24" rx="2.5" fill="#DCE6F2" stroke="#364B68" strokeWidth="2" />
      <rect x="11" y="12" width="26" height="16" fill="#3B86E8" stroke="#223B5E" strokeWidth="1.5" />
      <path d="M18 32h12l2 5H16l2-5Z" fill="#B8C4D4" stroke="#364B68" strokeWidth="1.8" />
      <rect x="12" y="37" width="24" height="4" rx="1.5" fill="#9AA8BC" stroke="#364B68" strokeWidth="1.6" />
    </svg>
  );
}

function RecycleBinIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M13 15h22l-2.5 24h-17L13 15Z" fill="#E3EDF7" stroke="#455B75" strokeWidth="2" />
      <rect x="11" y="11" width="26" height="4" rx="1.5" fill="#C4D4E6" stroke="#455B75" strokeWidth="1.8" />
      <path d="M21 23l3-4 3 4m-5.5 5.5L19 31l3 2.5m7-5L31 31l-3 2.5" stroke="#388E3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ConnectDesktopSection({ onNavigateSection }) {
  const { brand, social, assets } = PORTFOLIO_CONFIG;

  const [wallpaperMissing, setWallpaperMissing] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState('explore');
  const [clockText, setClockText] = useState('');

  const profiles = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      label: 'LinkedIn',
      handle: 'sara-kadam-002b3b270',
      url: social.linkedin,
    },
    {
      id: 'github',
      name: 'GitHub',
      label: 'GitHub',
      handle: 'github.com/sarakadam29',
      url: social.github,
    },
    {
      id: 'neetcode',
      name: 'NeetCode',
      label: 'NeetCode',
      handle: 'TitanWither671',
      url: social.neetcode,
    },
  ];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isEnlarged) {
        setIsEnlarged(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEnlarged]);

  const openExploreSara = () => {
    setSelectedDesktopIcon('explore');
    setWindowOpen(true);
    setIsMinimized(false);
    setStartOpen(false);
  };

  const handleTaskbarWindowClick = () => {
    setStartOpen(false);
    if (!windowOpen) {
      setWindowOpen(true);
      setIsMinimized(false);
    } else {
      setIsMinimized((prev) => !prev);
    }
  };

  return (
    <section id="contact" className="connect-section graph-paper-bg" aria-label="Connect Me">
      {/* Scrapbook header matching PDF Page 2 bottom */}
      <div className="connect-header">
        <div className="connect-header__left">
          <div className="connect-tag-sticker">CONTACT ME</div>
          <div className="connect-heart-bubble" aria-hidden="true">
            <HeartSticker size={22} color="#F294A5" />
          </div>
          <SparkleDoodle size={18} color="#F3C644" className="connect-sparkle-l" />
        </div>

        <div className="connect-header__center">
          <h2 className="connect-title">LET&apos;S CONNECT</h2>
          <p className="connect-subtitle">
            SARA KADAM • AI &amp; ML STUDENT &amp; FULL-STACK BUILDER // FOOTER
          </p>
        </div>

        <div className="connect-header__right">
          <div className="connect-copy-badge">
            SARA
            <br />© {brand.copyrightYear}
          </div>
          <SparkleDoodle size={18} color="#F3C644" className="connect-sparkle-r" />
          <div className="connect-end-tag">
            SCROLL TO
            <br />
            THE END
          </div>
        </div>
      </div>

      {/* Monitor Frame (inline or enlarged overlay via Enlarge screen button) */}
      <div className={`connect-monitor-stage ${isEnlarged ? 'is-enlarged' : ''}`}>
        <div className="crt-monitor">
          <div className="crt-bezel">
            {/* Windows XP Screen */}
            <div
              className="xp-desktop"
              onClick={() => setStartOpen(false)}
            >
              {/* Bliss Wallpaper */}
              {!wallpaperMissing ? (
                <img
                  src={assets.xpWallpaper}
                  alt=""
                  className="xp-wallpaper-img"
                  onError={() => setWallpaperMissing(true)}
                />
              ) : (
                <BlissFallbackSvg />
              )}

              <span className="xp-computer-label">Sara&apos;s computer</span>

              {/* Left Desktop Icons */}
              <div className="xp-desktop-icons" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className={`xp-desktop-icon ${
                    selectedDesktopIcon === 'explore' ? 'is-selected' : ''
                  }`}
                  onClick={openExploreSara}
                >
                  <DesktopFolderIcon open={windowOpen} />
                  <span>{brand.desktopFolderName}</span>
                </button>

                <button
                  type="button"
                  className={`xp-desktop-icon ${
                    selectedDesktopIcon === 'computer' ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setSelectedDesktopIcon('computer');
                    openExploreSara();
                  }}
                >
                  <MyComputerIcon />
                  <span>My Computer</span>
                </button>

                <button
                  type="button"
                  className={`xp-desktop-icon ${
                    selectedDesktopIcon === 'recycle' ? 'is-selected' : ''
                  }`}
                  onClick={() => setSelectedDesktopIcon('recycle')}
                >
                  <RecycleBinIcon />
                  <span>Recycle Bin</span>
                </button>

                <button
                  type="button"
                  className={`xp-desktop-icon ${
                    selectedDesktopIcon === 'projects' ? 'is-selected' : ''
                  }`}
                  onClick={() => {
                    setSelectedDesktopIcon('projects');
                    if (onNavigateSection) onNavigateSection('work');
                  }}
                >
                  <DesktopFolderIcon />
                  <span>Portfolio Projects</span>
                </button>
              </div>

              {/* Helpful prompt badge until visitor clicks EXPLORE SARA */}
              {!windowOpen && (
                <button
                  type="button"
                  className="xp-open-hint"
                  onClick={openExploreSara}
                >
                  ← Click <strong>{brand.desktopFolderName}</strong> to view profiles
                </button>
              )}

              {/* Explorer Window */}
              <div className="xp-window-layer" onClick={(e) => e.stopPropagation()}>
                <AnimatePresence>
                  {windowOpen && !isMinimized && (
                    <ExplorerWindow
                      folderName={brand.desktopFolderName}
                      directoryPath={brand.windowsDirectory}
                      profiles={profiles}
                      email={social.email}
                      isMaximized={isMaximized}
                      onMinimize={() => setIsMinimized(true)}
                      onToggleMaximize={() => setIsMaximized((m) => !m)}
                      onClose={() => {
                        setWindowOpen(false);
                        setIsMinimized(false);
                        setIsMaximized(false);
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Classic XP Start Menu */}
              {startOpen && (
                <div
                  className="xp-start-menu"
                  onClick={(e) => e.stopPropagation()}
                  role="menu"
                >
                  <div className="xp-start-menu__header">
                    <span className="xp-start-avatar">SK</span>
                    <span>{brand.name}</span>
                  </div>
                  <div className="xp-start-menu__body">
                    <button type="button" onClick={openExploreSara}>
                      📁 {brand.desktopFolderName}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStartOpen(false);
                        if (onNavigateSection) onNavigateSection('about-settled');
                      }}
                    >
                      ✨ About Sara
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStartOpen(false);
                        if (onNavigateSection) onNavigateSection('work');
                      }}
                    >
                      💻 Work Archive
                    </button>
                    <a href={`mailto:${social.email}`}>✉ Email Sara</a>
                  </div>
                </div>
              )}

              {/* Windows XP Luna Taskbar */}
              <div className="xp-taskbar" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className={`xp-start-btn ${startOpen ? 'is-active' : ''}`}
                  onClick={() => setStartOpen((v) => !v)}
                >
                  <span className="xp-start-flag" aria-hidden="true">
                    <i className="f-r" />
                    <i className="f-g" />
                    <i className="f-b" />
                    <i className="f-y" />
                  </span>
                  <span>start</span>
                </button>

                <div className="xp-taskbar-tasks">
                  {windowOpen && (
                    <button
                      type="button"
                      className={`xp-task-tab ${!isMinimized ? 'is-active' : ''}`}
                      onClick={handleTaskbarWindowClick}
                    >
                      <span>📁</span>
                      <span>{brand.desktopFolderName}</span>
                    </button>
                  )}
                </div>

                <div className="xp-tray">
                  <span aria-hidden="true">🔊</span>
                  <span className="xp-tray__clock">{clockText || '01:45 PM'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Monitor Chin Controls */}
          <div className="crt-chin">
            <span className="crt-led" aria-hidden="true" />
            <div className="crt-buttons" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        {/* Enlarge screen button (from reference video 00:00-00:05) */}
        <button
          type="button"
          className="connect-enlarge-btn"
          onClick={() => setIsEnlarged((v) => !v)}
        >
          <span>{isEnlarged ? 'Exit enlarged screen ↙' : 'Enlarge screen ↗'}</span>
        </button>
      </div>
    </section>
  );
}
