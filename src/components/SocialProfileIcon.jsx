import './SocialProfileIcon.css';

export function ProfileBrandGlyph({ id, size = 44 }) {
  if (id === 'linkedin') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="8" fill="#0A66C2" />
        <circle cx="15.5" cy="15.5" r="2.8" fill="#FFFFFF" />
        <rect x="13" y="21" width="5" height="15" rx="1" fill="#FFFFFF" />
        <path
          d="M22.5 21h4.6v2.1c.9-1.4 2.5-2.5 4.9-2.5 4.2 0 6 2.7 6 6.8V36h-5v-7.7c0-2-.7-3.4-2.5-3.4-1.8 0-3 1.3-3 3.4V36h-5V21Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (id === 'github') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 5C13.5 5 5 13.6 5 24.2c0 8.5 5.4 15.7 13 18.3.95.18 1.3-.42 1.3-.93 0-.46-.02-1.97-.02-3.58-4.78.9-6.02-1.18-6.4-2.26-.21-.56-1.15-2.28-1.97-2.74-.67-.37-1.63-1.27-.02-1.29 1.51-.02 2.59 1.4 2.95 1.98 1.73 2.93 4.49 2.11 5.6 1.6.17-1.26.67-2.11 1.22-2.6-4.23-.49-8.66-2.13-8.66-9.47 0-2.09.74-3.81 1.96-5.15-.2-.48-.86-2.46.19-5.11 0 0 1.6-.52 5.25 1.97a18.1 18.1 0 0 1 9.56 0c3.65-2.5 5.25-1.97 5.25-1.97 1.05 2.65.39 4.63.19 5.11 1.22 1.34 1.96 3.05 1.96 5.15 0 7.36-4.44 8.98-8.68 9.46.69.6 1.29 1.75 1.29 3.55 0 2.56-.02 4.63-.02 5.26 0 .51.35 1.12 1.31.93A19.22 19.22 0 0 0 43 24.2C43 13.6 34.5 5 24 5Z"
          fill="#1B1F23"
        />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="9" fill="#181A20" stroke="#36D399" strokeWidth="2.2" />
      <path
        d="M17 18L11 24L17 30"
        stroke="#36D399"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 18L37 24L31 30"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 15L22 33"
        stroke="#FACC15"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SocialProfileIcon({
  profile,
  isSelected,
  onHover,
  onLeave,
  onSelect,
}) {
  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`xp-shortcut-icon ${isSelected ? 'is-selected' : ''}`}
      onMouseEnter={() => onHover(profile)}
      onFocus={() => onHover(profile)}
      onMouseLeave={onLeave}
      onClick={() => onSelect(profile)}
      aria-label={`Open ${profile.name} profile in new tab`}
    >
      <div className="xp-shortcut-icon__graphic">
        <ProfileBrandGlyph id={profile.id} size={46} />
        <span className="xp-shortcut-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <span className="xp-shortcut-icon__label">{profile.label}</span>
    </a>
  );
}
