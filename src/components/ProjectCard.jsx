import { motion } from 'framer-motion';
import { WashiTape } from './Sticker';
import './ProjectCard.css';

function GitHubMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function StatusSticker({ label, variant }) {
  if (variant === 'starburst') {
    return (
      <div className="project-card__starburst" aria-label={label}>
        <svg viewBox="0 0 100 100" className="project-card__starburst-svg" aria-hidden="true">
          <path
            d="M50 3 L58 12 L69 7 L73 17 L85 17 L85 29 L95 34 L91 45 L98 54 L90 63 L93 74 L82 78 L81 90 L70 90 L63 98 L52 93 L42 98 L34 90 L22 91 L20 79 L9 76 L11 65 L3 56 L10 47 L6 36 L16 31 L16 19 L28 18 L32 8 L43 11 Z"
            fill="#F3C644"
            stroke="#222222"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
        <span className="project-card__starburst-text">{label}</span>
      </div>
    );
  }

  return (
    <div className="project-card__stamp">
      <span>{label}</span>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const hasLinks = Boolean(project.liveDemoUrl || project.githubUrl);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      className="project-card"
    >
      <WashiTape variant="kraft" className="project-card__tape-tl" />
      <WashiTape
        variant={project.accentColor === 'coral' ? 'blue-grid' : 'pink-stripe'}
        className="project-card__tape-tr"
      />

      {project.statusBadge && (
        <StatusSticker label={project.statusBadge} variant={project.statusVariant} />
      )}

      <div className="project-card__header">
        <span className="project-card__number">
          PROJECT {project.number} • {project.category}
        </span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
      </div>

      {project.techStack.length > 0 && (
        <div className="project-card__tags" aria-label="Technology stack">
          {project.techStack.map((tech) => (
            <span key={tech} className="project-card__tag">
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="project-card__actions">
        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`scrap-btn project-card__btn ${
              project.accentColor === 'green'
                ? 'project-card__btn--green'
                : 'scrap-btn--coral'
            }`}
          >
            <span>LIVE DEMO</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="scrap-btn project-card__btn"
          >
            <GitHubMark />
            <span>GITHUB</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        {!hasLinks && (
          <span className="project-card__category-note">
            BI &amp; ETL Analytics Case Study
          </span>
        )}
      </div>
    </motion.article>
  );
}
