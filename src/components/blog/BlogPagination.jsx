import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BlogPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="blog-pagination" aria-label="Blog pagination">
      <button
        type="button"
        className="blog-pagination__btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
        <span>Previous</span>
      </button>

      <div className="blog-pagination__numbers">
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`blog-pagination__number${currentPage === p ? ' active' : ''}`}
            onClick={() => onPageChange(p)}
            aria-current={currentPage === p ? 'page' : undefined}
            aria-label={`Page ${p}`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="blog-pagination__btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <span>Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
