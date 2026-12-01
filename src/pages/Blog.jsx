import { useState, useMemo, useEffect } from 'react';
import blogPostsData from '../data/blogPosts.json';
import { blogCategories } from '../data/blogCategories';
import BlogCard from '../components/blog/BlogCard';
import BlogSearch from '../components/blog/BlogSearch';
import BlogCategories from '../components/blog/BlogCategories';
import BlogPagination from '../components/blog/BlogPagination';
import { ArrowLeft, BookOpen, Sparkles } from 'lucide-react';
import { logEvent } from '../utils/logger';
import { updatePageMetadata } from '../utils/seo';

const POSTS_PER_PAGE = 6;

export default function Blog({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    updatePageMetadata({
      title: 'Technical Blog & Publications | Keyan',
      description:
        "Explore Keyan's technical publications on Linux system administration, Ansible automation, DevOps pipelines, Docker, networking, cybersecurity, and software development.",
      canonical: '/blog/',
      ogType: 'website',
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    logEvent('blog_index_view');
  }, []);

  const featuredPost = useMemo(() => {
    return blogPostsData.find((p) => p.featured) || blogPostsData[0];
  }, []);

  const filteredPosts = useMemo(() => {
    return blogPostsData.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' ||
        (post.category || '').toLowerCase() === activeCategory.toLowerCase();

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(query)));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleBackToHome = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.location.pathname = '/';
    }
  };

  return (
    <div className="blog-page">
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div className="blog-nav-bar">
          <a href="/" onClick={handleBackToHome} className="blog-back-btn">
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </a>
        </div>

        {/* Header */}
        <header className="blog-header">
          <div className="section-label">Technical Publications</div>
          <h1 className="blog-page-title">Articles &amp; Field Notes</h1>
          <p className="blog-page-desc">
            Deep dives into Linux systems, DevOps pipelines, containerization, computer networking,
            cybersecurity research, and software engineering.
          </p>
        </header>

        {/* Featured Post Hero (shown when no search filter active) */}
        {!searchQuery && activeCategory === 'All' && featuredPost && (
          <div className="blog-featured-hero">
            <div className="blog-featured-hero__badge">
              <Sparkles size={14} />
              <span>Featured Post</span>
            </div>
            <h2 className="blog-featured-hero__title">
              <a
                href={`/blog/${featuredPost.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) onNavigate(`/blog/${featuredPost.slug}/`);
                  else window.location.pathname = `/blog/${featuredPost.slug}/`;
                }}
              >
                {featuredPost.title}
              </a>
            </h2>
            <p className="blog-featured-hero__desc">{featuredPost.description}</p>
            <div className="blog-card__meta">
              <span>{featuredPost.date}</span>
              <span>•</span>
              <span>{featuredPost.readingTime}</span>
              <span>•</span>
              <span className="blog-card__category">{featuredPost.category}</span>
            </div>
            <a
              href={`/blog/${featuredPost.slug}/`}
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate(`/blog/${featuredPost.slug}/`);
                else window.location.pathname = `/blog/${featuredPost.slug}/`;
              }}
              className="btn btn-primary btn-sm blog-featured-hero__cta"
            >
              <BookOpen size={16} />
              <span>Read Full Article</span>
            </a>
          </div>
        )}

        {/* Controls: Search and Categories */}
        <div className="blog-controls">
          <BlogSearch
            query={searchQuery}
            onChange={handleSearchChange}
            onClear={handleClearSearch}
          />
          <BlogCategories
            categories={blogCategories}
            activeCategory={activeCategory}
            onSelectCategory={handleCategorySelect}
          />
        </div>

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <>
            <div className="blog-grid" role="region" aria-label="Articles list">
              {paginatedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} onNavigate={onNavigate} />
              ))}
            </div>

            <BlogPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(p) => {
                setCurrentPage(p);
                window.scrollTo({ top: 400, behavior: 'smooth' });
              }}
            />
          </>
        ) : (
          <div className="blog-empty" role="status">
            <BookOpen size={48} className="blog-empty__icon" />
            <h3 className="blog-empty__title">No matching articles found</h3>
            <p className="blog-empty__desc">
              We couldn&apos;t find any articles matching &quot;{searchQuery}&quot; in category &quot;
              {activeCategory}&quot;.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
                setCurrentPage(1);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
