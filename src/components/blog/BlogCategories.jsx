export default function BlogCategories({ categories, activeCategory, onSelectCategory }) {
  return (
    <div className="blog-categories" role="navigation" aria-label="Filter articles by category">
      <div className="blog-categories__list">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={`blog-category-btn${isActive ? ' active' : ''}`}
              onClick={() => onSelectCategory(category)}
              aria-pressed={isActive}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
