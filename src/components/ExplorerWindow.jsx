import { useState } from 'react';
import { motion } from 'framer-motion';
import SocialProfileIcon, { ProfileBrandGlyph } from './SocialProfileIcon';
import './ExplorerWindow.css';

function XpFolderSmallIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2 5.5C2 4.7 2.7 4 3.5 4H8l1.6 1.8h6.9c.8 0 1.5.7 1.5 1.5v7.2c0 .8-.7 1.5-1.5 1.5h-13C2.7 16 2 15.3 2 14.5v-9Z"
        fill="#F5C84B"
        stroke="#8B6914"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default function ExplorerWindow({
  folderName,
  directoryPath,
  profiles,
  email,
  isMaximized,
  onMinimize,
  onToggleMaximize,
  onClose,
}) {
  const [hoveredProfile, setHoveredProfile] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [tasksOpen, setTasksOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(true);

  const activeDetails =
    hoveredProfile || profiles.find((p) => p.id === selectedId) || null;

  return (
    <motion.div
      className={`xp-window ${isMaximized ? 'is-maximized' : ''}`}
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 10 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      role="dialog"
      aria-label={`${folderName} Windows Explorer`}
    >
      {/* XP Luna Blue Title Bar */}
      <div className="xp-titlebar" onDoubleClick={onToggleMaximize}>
        <div className="xp-titlebar__left">
          <XpFolderSmallIcon />
          <span className="xp-titlebar__text">{folderName}</span>
        </div>

        <div className="xp-titlebar__controls">
          <button
            type="button"
            className="xp-ctrl-btn"
            onClick={onMinimize}
            aria-label="Minimize window"
            title="Minimize"
          >
            _
          </button>
          <button
            type="button"
            className="xp-ctrl-btn"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
            title={isMaximized ? 'Restore' : 'Maximize'}
          >
            □
          </button>
          <button
            type="button"
            className="xp-ctrl-btn xp-ctrl-btn--close"
            onClick={onClose}
            aria-label="Close window"
            title="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="xp-menubar">
        <div className="xp-menubar__items">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Favorites</span>
          <span>Tools</span>
          <span>Help</span>
        </div>
        <div className="xp-menubar__flag" aria-hidden="true">
          <span className="flag-r" />
          <span className="flag-g" />
          <span className="flag-b" />
          <span className="flag-y" />
        </div>
      </div>

      {/* Classic XP Toolbar */}
      <div className="xp-toolbar">
        <button
          type="button"
          className="xp-tool-btn"
          onClick={onClose}
          title="Back to Desktop"
        >
          <span className="xp-tool-circle xp-tool-circle--green">←</span>
          <span>Back</span>
        </button>
        <button type="button" className="xp-tool-btn xp-tool-btn--muted" disabled>
          <span className="xp-tool-circle">→</span>
        </button>
        <span className="xp-toolbar__sep" />
        <button type="button" className="xp-tool-btn" onClick={onClose}>
          <span>📁</span>
          <span>Up</span>
        </button>
        <span className="xp-toolbar__sep" />
        <span className="xp-tool-static">🔍 Search</span>
        <span className="xp-tool-static">🗂 Folders</span>
      </div>

      {/* Address Bar */}
      <div className="xp-addressbar">
        <span className="xp-addressbar__label">Address</span>
        <div className="xp-addressbar__input">
          <XpFolderSmallIcon />
          <span>{directoryPath}</span>
        </div>
        <button type="button" className="xp-addressbar__go" aria-label="Go">
          <span className="xp-go-arrow">▶</span>
          <span>Go</span>
        </button>
      </div>

      {/* Main Split Content: Left Task Pane + Right Shortcut Icons */}
      <div className="xp-explorer-body">
        <aside className="xp-taskpane">
          {/* Folder / Internet Shortcuts Box */}
          <div className="xp-taskbox">
            <button
              type="button"
              className="xp-taskbox__header"
              onClick={() => setTasksOpen((v) => !v)}
            >
              <span>Internet shortcuts</span>
              <span>{tasksOpen ? '▴' : '▾'}</span>
            </button>
            {tasksOpen && (
              <div className="xp-taskbox__content">
                <p className="xp-taskbox__hint">
                  Hover to preview details. Click any profile icon to open in a new tab.
                </p>
                <a
                  href={`mailto:${email}`}
                  className="xp-taskbox__link"
                >
                  ✉ Email: {email}
                </a>
              </div>
            )}
          </div>

          {/* Dynamic Details Box (matches video hover behavior!) */}
          <div className="xp-taskbox">
            <button
              type="button"
              className="xp-taskbox__header"
              onClick={() => setDetailsOpen((v) => !v)}
            >
              <span>Details</span>
              <span>{detailsOpen ? '▴' : '▾'}</span>
            </button>
            {detailsOpen && (
              <div className="xp-taskbox__content xp-details-pane">
                {activeDetails ? (
                  <>
                    <div className="xp-details-pane__icon">
                      <ProfileBrandGlyph id={activeDetails.id} size={46} />
                    </div>
                    <strong className="xp-details-pane__name">
                      {activeDetails.name}
                    </strong>
                    <span className="xp-details-pane__sub">
                      {activeDetails.handle}
                    </span>
                    <span className="xp-details-pane__type">Internet Shortcut</span>
                  </>
                ) : (
                  <>
                    <strong className="xp-details-pane__name">{folderName}</strong>
                    <span className="xp-details-pane__sub">File Folder</span>
                    <span className="xp-details-pane__type">
                      {profiles.length} profile links inside
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Right File Area */}
        <div className="xp-filepane">
          <div className="xp-filepane__grid">
            {profiles.map((profile) => (
              <SocialProfileIcon
                key={profile.id}
                profile={profile}
                isSelected={selectedId === profile.id}
                onHover={(p) => setHoveredProfile(p)}
                onLeave={() => setHoveredProfile(null)}
                onSelect={(p) => setSelectedId(p.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="xp-statusbar">
        <span>{profiles.length} objects</span>
        <span>Internet</span>
      </div>
    </motion.div>
  );
}
