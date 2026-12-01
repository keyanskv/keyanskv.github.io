import { Search, X } from 'lucide-react';

export default function BlogSearch({ query, onChange, onClear }) {
  return (
    <div className="blog-search" role="search">
      <label htmlFor="blog-search-input" className="sr-only">
        Search articles
      </label>
      <div className="blog-search__wrapper">
        <Search className="blog-search__icon" size={18} aria-hidden="true" />
        <input
          id="blog-search-input"
          type="search"
          className="blog-search__input"
          placeholder="Search articles by title, description, or tags..."
          value={query}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="blog-search__clear"
            onClick={onClear}
            aria-label="Clear search input"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
