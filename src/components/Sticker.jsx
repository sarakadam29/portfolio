import './Sticker.css';

export function WashiTape({ variant = 'kraft', className = '' }) {
  return <span className={`washi-tape washi-tape--${variant} ${className}`} aria-hidden="true" />;
}

export function ScallopedSealSticker({ text, subIcon = 'laptop', className = '' }) {
  return (
    <div className={`sticker-scalloped ${className}`}>
      <svg viewBox="0 0 100 100" className="sticker-scalloped__bg" aria-hidden="true">
        <path
          d="M50 3 L58 11 L69 7 L73 17 L85 17 L85 29 L95 34 L91 45 L98 54 L90 63 L93 74 L82 78 L81 90 L70 90 L63 98 L52 93 L42 98 L34 90 L22 91 L20 79 L9 76 L11 65 L3 56 L10 47 L6 36 L16 31 L16 19 L28 18 L32 8 L43 11 Z"
          fill="#F3C644"
          stroke="#222222"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <div className="sticker-scalloped__content">
        <span className="sticker-scalloped__text">{text}</span>
        {subIcon === 'laptop' && (
          <svg width="20" height="14" viewBox="0 0 24 16" fill="none" aria-hidden="true">
            <rect x="4" y="2" width="16" height="10" rx="1.5" fill="#FFFDF7" stroke="#222" strokeWidth="1.8" />
            <path d="M2 13.5H22" stroke="#222" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

export function OvalBadgeSticker({ text, icon = null, variant = 'mustard', className = '' }) {
  return (
    <div className={`sticker-oval sticker-oval--${variant} ${className}`}>
      <span>{text}</span>
      {icon === 'trophy' && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 4h10v6a5 5 0 0 1-10 0V4Zm0 2H4v2a3 3 0 0 0 3 3m10-5h3v2a3 3 0 0 1-3 3m-5 4v4m-4 0h8"
            stroke="#222"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export function SmileySticker({ size = 44, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <circle cx="25" cy="25" r="19" fill="#222" />
      <circle cx="23" cy="23" r="19" fill="#F3C644" stroke="#222" strokeWidth="2.4" />
      <circle cx="17" cy="19" r="2.1" fill="#222" />
      <circle cx="29" cy="19" r="2.1" fill="#222" />
      <path
        d="M15.5 26.5c2.1 4.2 12.9 4.2 15 0"
        stroke="#222"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function SparkleDoodle({ size = 26, color = '#F3C644', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <path
        d="M16 2 L19.8 12.2 L30 16 L19.8 19.8 L16 30 L12.2 19.8 L2 16 L12.2 12.2 Z"
        fill={color}
        stroke="#222222"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarburstPin({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 2 L24 12 L34 6 L28 16 L38 20 L28 24 L34 34 L24 28 L20 38 L16 28 L6 34 L12 24 L2 20 L12 16 L6 6 L16 12 Z"
        fill="#F3C644"
        stroke="#222222"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FlowerDoodle({ size = 34, petalColor = '#DCEEE2', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <circle cx="20" cy="9" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="29.5" cy="14.5" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="29.5" cy="25.5" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="20" cy="31" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="10.5" cy="25.5" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="10.5" cy="14.5" r="5.5" fill={petalColor} stroke="#222" strokeWidth="2" />
      <circle cx="20" cy="20" r="5" fill="#F3C644" stroke="#222" strokeWidth="2" />
    </svg>
  );
}

export function HeartSticker({ size = 32, color = '#F06D53', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 34"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 30 C18 30 4 21.5 4 11.5 C4 6.8 7.8 3.5 12 3.5 C14.8 3.5 17 5.2 18 7.2 C19 5.2 21.2 3.5 24 3.5 C28.2 3.5 32 6.8 32 11.5 C32 21.5 18 30 18 30 Z"
        fill={color}
        stroke="#222222"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloppySticker({ size = 38, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={`sticker-svg ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="32" height="32" rx="3" fill="#6C9AE8" stroke="#222" strokeWidth="2.3" />
      <rect x="10" y="4" width="18" height="12" fill="#E8EEF8" stroke="#222" strokeWidth="2" />
      <rect x="21" y="6.5" width="4" height="7" fill="#222" />
      <rect x="9" y="21" width="22" height="15" rx="1" fill="#FFFDF7" stroke="#222" strokeWidth="2" />
      <line x1="13" y1="26" x2="27" y2="26" stroke="#222" strokeWidth="1.6" />
      <line x1="13" y1="30.5" x2="24" y2="30.5" stroke="#222" strokeWidth="1.6" />
    </svg>
  );
}
