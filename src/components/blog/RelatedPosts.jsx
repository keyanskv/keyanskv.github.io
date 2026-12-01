import BlogCard from './BlogCard';

export default function RelatedPosts({ currentSlug, category, posts, onNavigate }) {
  const related = posts
    .filter((p) => p.slug !== currentSlug && (p.category === category || p.featured))
    .slice(0, 2);

  if (related.length === 0) return null;

  return (
    <section className="related-posts" aria-labelledby="related-heading">
      <h3 id="related-heading" className="related-posts__title">
        Related Articles
      </h3>
      <div className="related-posts__grid">
        {related.map((post) => (
          <BlogCard key={post.slug} post={post} onNavigate={onNavigate} />
        ))}
      </div>
    </section>
  );
}
