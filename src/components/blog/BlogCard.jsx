import { Calendar, Clock, Tag } from 'lucide-react';

export default function BlogCard({ post, onNavigate }) {
  const handleClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(`/blog/${post.slug}/`);
    } else {
      window.location.pathname = `/blog/${post.slug}/`;
    }
  };

  return (
    <article className="blog-card" aria-labelledby={`post-title-${post.slug}`}>
      {post.featured_image && (
        <a
          href={`/blog/${post.slug}/`}
          onClick={handleClick}
          className="blog-card__thumb-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={post.featured_image}
            alt={post.featured_image_alt || post.title}
            className="blog-card__thumb"
            loading="lazy"
            decoding="async"
          />
        </a>
      )}

      <div className="blog-card__header">
        <span className="blog-card__category">{post.category}</span>
        {post.featured && <span className="blog-card__badge">Featured</span>}
      </div>

      <h3 id={`post-title-${post.slug}`} className="blog-card__title">
        <a href={`/blog/${post.slug}/`} onClick={handleClick}>
          {post.title}
        </a>
      </h3>

      <p className="blog-card__description">{post.description}</p>

      <div className="blog-card__meta">
        <span className="blog-card__meta-item">
          <Calendar size={14} aria-hidden="true" />
          <time dateTime={post.date}>{post.date}</time>
        </span>
        <span className="blog-card__meta-item">
          <Clock size={14} aria-hidden="true" />
          <span>{post.readingTime}</span>
        </span>
      </div>

      {post.tags && post.tags.length > 0 && (
        <div className="blog-card__tags" aria-label="Tags">
          {post.tags.map((tag) => (
            <span key={tag} className="blog-tag">
              <Tag size={10} aria-hidden="true" />
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="blog-card__footer">
        <a
          href={`/blog/${post.slug}/`}
          className="blog-card__link"
          onClick={handleClick}
          aria-label={`Read article: ${post.title}`}
        >
          Read Article &rarr;
        </a>
      </div>
    </article>
  );
}
