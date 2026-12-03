import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import ProjectFilters from './ProjectFilters';
import ProjectCard from './ProjectCard';
import { OvalBadgeSticker, SmileySticker } from './Sticker';
import './WorkArchiveSection.css';

export default function WorkArchiveSection() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const getCategoryCount = (category) =>
    PROJECTS.filter((p) => p.filterTags.includes(category)).length;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.filterTags.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="work" className="work-section graph-paper-bg" aria-label="Work Archive">
      {/* Pastel paper scraps */}
      <div className="paper-scrap paper-scrap--tan work-scrap--tl" aria-hidden="true" />
      <div className="paper-scrap paper-scrap--pink work-scrap--tr" aria-hidden="true" />
      <div className="paper-scrap paper-scrap--blue work-scrap--bl" aria-hidden="true" />
      <div className="paper-scrap paper-scrap--yellow work-scrap--br" aria-hidden="true" />

      <div className="work-container">
        {/* Header with stickers + WORK ARCHIVE display headline */}
        <header className="work-header">
          <div className="work-header__stickers-left">
            <div className="work-badge-tilt work-badge-tilt--1">
              <OvalBadgeSticker text="SELECTED BUILDS ⚡" variant="mustard" />
            </div>
            <div className="work-badge-tilt work-badge-tilt--2">
              <OvalBadgeSticker text="AI • WEB • DATA" variant="cream" />
            </div>
          </div>

          <h2 className="work-title">
            <span className="work-title__work">WORK</span>{' '}
            <span className="work-title__archive">ARCHIVE</span>
          </h2>

          <div className="work-header__stickers-right">
            <div className="work-badge-tilt work-badge-tilt--3">
              <OvalBadgeSticker text="MADE WITH CODE" variant="peach" />
            </div>
            <div className="work-badge-tilt work-badge-tilt--4">
              <OvalBadgeSticker text="2024–2026" variant="cream" />
            </div>
            <SmileySticker size={36} className="work-header__smiley" />
          </div>
        </header>

        {/* Working Category Filter Pills */}
        <ProjectFilters
          categories={PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          totalCount={PROJECTS.length}
          getCategoryCount={getCategoryCount}
        />

        {/* Balanced Centered 3-Per-Row Scrapbook Grid */}
        <div className="work-grid-centered">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <div key={project.id} className="work-grid-centered__item">
                <ProjectCard project={project} />
              </div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
