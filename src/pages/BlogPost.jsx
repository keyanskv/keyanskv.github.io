import { useEffect, useState, useMemo } from 'react';
import blogPostsData from '../data/blogPosts.json';
import RelatedPosts from '../components/blog/RelatedPosts';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Check } from 'lucide-react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-yaml';
import 'prismjs/components/prism-docker';
import { logEvent } from '../utils/logger';
import { updatePageMetadata } from '../utils/seo';

// Map markdown filenames (e.g. day-02-first-playbook.md) to blog routes
const mdFileToRoute = new Map(
  blogPostsData
    .filter((p) => p.file && p.slug)
    .flatMap((p) => {
      const route = `/blog/${p.slug}/`;
      const baseName = p.file.split('/').pop();
      return [
        [p.file, route],
        [baseName, route],
      ];
    })
);

// Configure marked with custom heading IDs and internal markdown link resolution
const renderer = new marked.Renderer();
renderer.heading = function ({ tokens, depth }) {
  const text = this.parser.parseInline(tokens);
  const plainText = text.replace(/<[^>]*>/g, '');
  const id = plainText
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
  return `<h${depth} id="${id}">${text}</h${depth}>\n`;
};

const defaultLinkRenderer = marked.Renderer.prototype.link;
renderer.link = function (token) {
  let href = token.href;
  if (href && !/^(https?:|mailto:|#|\/)/.test(href)) {
    const cleanHref = href.replace(/^\.\//, '').split('#')[0];
    const hash = href.includes('#') ? `#${href.split('#')[1]}` : '';
    const mapped = mdFileToRoute.get(cleanHref) || mdFileToRoute.get(cleanHref.split('/').pop());
    if (mapped) {
      href = `${mapped}${hash}`;
    }
  }
  return defaultLinkRenderer.call(this, { ...token, href });
};

marked.setOptions({
  renderer,
  gfm: true,
  breaks: true,
});

export default function BlogPost({ slug, onNavigate }) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const postIndex = useMemo(() => {
    return blogPostsData.findIndex((p) => p.slug === slug);
  }, [slug]);

  const post = blogPostsData[postIndex];
  const prevPost = postIndex > 0 ? blogPostsData[postIndex - 1] : null;
  const nextPost =
    postIndex >= 0 && postIndex < blogPostsData.length - 1 ? blogPostsData[postIndex + 1] : null;

  // Process markdown into sanitized HTML
  const sanitizedHtml = useMemo(() => {
    if (!post?.content) return '';
    const rawHtml = marked.parse(post.content);
    return DOMPurify.sanitize(rawHtml);
  }, [post]);

  useEffect(() => {
    if (post) {
      updatePageMetadata({
        title: post.seo_title || `${post.title} | Keyan's Blog`,
        description: post.description,
        canonical: post.canonical_url || `/blog/${post.slug}/`,
        ogType: 'article',
        image: post.featured_image || '/profile.jpg',
      });
      window.scrollTo({ top: 0, behavior: 'instant' });
      logEvent('blog_post_view', { slug: post.slug, title: post.title });

      // Run syntax highlighting
      setTimeout(() => {
        Prism.highlightAll();
      }, 50);
    } else {
      updatePageMetadata({
        title: 'Article Not Found | Keyan',
        description: 'The requested blog article does not exist or may have been moved.',
        canonical: '/blog/',
        robots: 'noindex, nofollow',
      });
    }
  }, [post]);

  if (!post) {
    return (
      <div className="blog-page">
        <div className="container">
          <div className="blog-empty">
            <h2>Article Not Found</h2>
            <p>The requested blog article does not exist or may have been moved.</p>
            <a
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/blog/');
                else window.location.pathname = '/blog/';
              }}
              className="btn btn-primary btn-sm"
            >
              Back to Blog
            </a>
          </div>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    const currentUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.description,
          url: currentUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Fallback
    }
  };

  const copyCode = (codeText) => {
    navigator.clipboard.writeText(codeText);
  };

  return (
    <article className="blog-article-page" aria-labelledby="article-title">
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div className="blog-nav-bar">
          <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/');
                else window.location.pathname = '/';
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/blog/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/blog/');
                else window.location.pathname = '/blog/';
              }}
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="blog-breadcrumbs__current" aria-current="page">
              {post.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            className="blog-share-btn"
            aria-label="Share article"
          >
            {copiedUrl ? (
              <>
                <Check size={16} />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 size={16} />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {/* Back link */}
        <div className="blog-back-row">
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('/blog/');
              else window.location.pathname = '/blog/';
            }}
            className="blog-back-btn"
          >
            <ArrowLeft size={16} />
            <span>Back to All Articles</span>
          </a>
        </div>

        {/* Article Header */}
        <header className="article-header">
          <div className="article-header__meta-top">
            <span className="blog-card__category">{post.category}</span>
            {post.featured && <span className="blog-card__badge">Featured</span>}
          </div>

          <h1 id="article-title" className="article-title">
            {post.title}
          </h1>

          <p className="article-description">{post.description}</p>

          <div className="article-meta-row">
            <div className="article-meta-author">
              <span className="article-author-name">By {post.author || 'Keyan'}</span>
            </div>
            <div className="article-meta-details">
              <span className="blog-card__meta-item">
                <Calendar size={15} aria-hidden="true" />
                <time dateTime={post.date}>Published: {post.date}</time>
              </span>
              {post.updated && post.updated !== post.date && (
                <span className="blog-card__meta-item">
                  <Clock size={15} aria-hidden="true" />
                  <time dateTime={post.updated}>Updated: {post.updated}</time>
                </span>
              )}
              <span className="blog-card__meta-item">
                <Clock size={15} aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="blog-card__tags article-tags-list" aria-label="Tags">
              {post.tags.map((tag) => (
                <span key={tag} className="blog-tag">
                  <Tag size={12} aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </div>
          )}

          {post.featured_image && (
            <figure className="article-featured-image">
              <img
                src={post.featured_image}
                alt={post.featured_image_alt || post.title}
                loading="eager"
                decoding="async"
              />
            </figure>
          )}
        </header>

        {/* Article Layout with Table of Contents */}
        <div className="article-layout">
          {/* Main Markdown Body */}
          <div className="article-main">
            <div
              className="article-body prose"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
              onClick={(e) => {
                // Attach copy functionality to code blocks if clicked on copy icon
                const target = e.target.closest('.copy-code-btn');
                if (target) {
                  const pre = target.closest('pre');
                  const code = pre?.querySelector('code');
                  if (code) {
                    copyCode(code.innerText, target.dataset.id);
                  }
                  return;
                }

                // Handle internal blog links smoothly via SPA router
                const anchor = e.target.closest('a[href]');
                if (anchor && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  const href = anchor.getAttribute('href');
                  if (href && href.startsWith('/blog/') && onNavigate) {
                    e.preventDefault();
                    onNavigate(href.split('#')[0]);
                  }
                }
              }}
            />

            {/* Post-reading navigation: Previous and Next */}
            <nav className="article-pager" aria-label="Adjacent articles">
              {prevPost ? (
                <a
                  href={`/blog/${prevPost.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(`/blog/${prevPost.slug}/`);
                    else window.location.pathname = `/blog/${prevPost.slug}/`;
                  }}
                  className="article-pager__item article-pager__item--prev"
                >
                  <span className="article-pager__direction">&larr; Previous</span>
                  <span className="article-pager__title">{prevPost.title}</span>
                </a>
              ) : (
                <div />
              )}

              {nextPost && (
                <a
                  href={`/blog/${nextPost.slug}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(`/blog/${nextPost.slug}/`);
                    else window.location.pathname = `/blog/${nextPost.slug}/`;
                  }}
                  className="article-pager__item article-pager__item--next"
                >
                  <span className="article-pager__direction">Next &rarr;</span>
                  <span className="article-pager__title">{nextPost.title}</span>
                </a>
              )}
            </nav>

            {/* Related Posts */}
            <RelatedPosts
              currentSlug={post.slug}
              category={post.category}
              posts={blogPostsData}
              onNavigate={onNavigate}
            />
          </div>

          {/* Table of Contents Sidebar */}
          {post.headings && post.headings.length > 0 && (
            <aside className="article-sidebar" aria-label="Table of Contents">
              <div className="article-toc">
                <h4 className="article-toc__heading">On This Page</h4>
                <nav>
                  <ul className="article-toc__list">
                    {post.headings.map((h) => (
                      <li
                        key={h.id}
                        className={`article-toc__item article-toc__item--h${h.level}`}
                      >
                        <a href={`#${h.id}`}>{h.text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
}
