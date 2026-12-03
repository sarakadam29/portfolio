import './ProjectFilters.css';

export default function ProjectFilters({
  categories,
  activeCategory,
  onSelectCategory,
  totalCount,
  getCategoryCount,
}) {
  return (
    <div className="project-filters" role="tablist" aria-label="Filter projects by category">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const label =
          category === 'ALL'
            ? `ALL (${totalCount})`
            : `${category} (${getCategoryCount(category)})`;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`project-filter-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
