import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BLOG_POSTS_FILE = path.resolve(process.cwd(), 'src/data/blogPosts.json');
const BASE_URL = 'https://keyanskv.github.io';

export function generateStaticHtmlPages() {
  console.log('Generating static HTML pages for GitHub Pages direct routing...');

  if (!fs.existsSync(DIST_DIR)) {
    console.error(`Dist directory does not exist: ${DIST_DIR}`);
    return;
  }

  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error(`Root index.html not found in ${DIST_DIR}`);
    return;
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const posts = JSON.parse(fs.readFileSync(BLOG_POSTS_FILE, 'utf-8'));

  // 1. Generate /dist/blog/index.html
  const blogDir = path.join(DIST_DIR, 'blog');
  if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir, { recursive: true });
  }

  let blogIndexHtml = templateHtml;
  blogIndexHtml = blogIndexHtml.replace(
    /<title>.*?<\/title>/,
    '<title>Technical Blog &amp; Publications | Keyan</title>'
  );
  blogIndexHtml = blogIndexHtml.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/>/s,
    '<meta name="description" content="Explore Keyan\'s technical publications on Linux system administration, DevOps pipelines, Docker containers, networking, cybersecurity, and software development." />'
  );
  blogIndexHtml = blogIndexHtml.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/>/,
    `<link rel="canonical" href="${BASE_URL}/blog/" />`
  );
  // Replace OG tags
  blogIndexHtml = blogIndexHtml.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/>/,
    '<meta property="og:title" content="Technical Blog &amp; Articles | Keyan" />'
  );
  blogIndexHtml = blogIndexHtml.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/>/,
    '<meta property="og:description" content="Explore Keyan\'s technical publications on Linux, DevOps, networking, cybersecurity and software development." />'
  );
  blogIndexHtml = blogIndexHtml.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/>/,
    `<meta property="og:url" content="${BASE_URL}/blog/" />`
  );

  fs.writeFileSync(path.join(blogDir, 'index.html'), blogIndexHtml, 'utf-8');
  console.log('Generated: dist/blog/index.html');

  // 2. Generate /dist/blog/:slug/index.html for every post
  for (const post of posts) {
    const postDir = path.join(blogDir, post.slug);
    if (!fs.existsSync(postDir)) {
      fs.mkdirSync(postDir, { recursive: true });
    }

    let postHtml = templateHtml;
    const postUrl = `${BASE_URL}/blog/${post.slug}/`;
    const canonicalUrl = post.canonical_url || postUrl;
    const seoTitle = post.seo_title || `${post.title} | Keyan's Blog`;
    const imageUrl = post.featured_image
      ? /^https?:\/\//i.test(post.featured_image)
        ? post.featured_image
        : `${BASE_URL}${post.featured_image.startsWith('/') ? '' : '/'}${post.featured_image}`
      : `${BASE_URL}/profile.jpg`;

    // Title & Description
    postHtml = postHtml.replace(
      /<title>.*?<\/title>/,
      `<title>${escapeHtml(seoTitle)}</title>`
    );
    postHtml = postHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/>/s,
      `<meta name="description" content="${escapeHtml(post.description)}" />`
    );
    postHtml = postHtml.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/>/,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );

    // OpenGraph
    postHtml = postHtml.replace(
      /<meta\s+property="og:type"\s+content=".*?"\s*\/>/,
      '<meta property="og:type" content="article" />'
    );
    postHtml = postHtml.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(seoTitle)}" />`
    );
    postHtml = postHtml.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(post.description)}" />`
    );
    postHtml = postHtml.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/>/,
      `<meta property="og:url" content="${escapeHtml(postUrl)}" />`
    );
    postHtml = postHtml.replace(
      /<meta\s+property="og:image"\s+content=".*?"\s*\/>/s,
      `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`
    );

    // Twitter
    postHtml = postHtml.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(seoTitle)}" />`
    );
    postHtml = postHtml.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(post.description)}" />`
    );
    postHtml = postHtml.replace(
      /<meta\s+name="twitter:image"\s+content=".*?"\s*\/>/s,
      `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`
    );

    // Schema.org BlogPosting and BreadcrumbList injection
    const blogPosting = {
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.description,
      "image": imageUrl,
      "datePublished": post.date,
      "dateModified": post.updated || post.date,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": postUrl,
      },
      "url": postUrl,
      "author": {
        "@type": "Person",
        "name": post.author || "Keyan",
        "url": BASE_URL,
      },
      "publisher": {
        "@type": "Person",
        "name": "Keyan",
        "url": BASE_URL,
      },
      "articleSection": post.category,
      "keywords": post.tags ? post.tags.join(', ') : '',
    };

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        blogPosting,
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": BASE_URL,
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Blog",
              "item": `${BASE_URL}/blog/`,
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": post.title,
              "item": postUrl,
            },
          ],
        },
      ],
    };

    const articleMetaTags = [
      `<meta property="article:published_time" content="${escapeHtml(post.date)}" />`,
      `<meta property="article:modified_time" content="${escapeHtml(post.updated || post.date)}" />`,
      `<meta property="article:section" content="${escapeHtml(post.category)}" />`,
      post.featured_image_alt
        ? `<meta property="og:image:alt" content="${escapeHtml(post.featured_image_alt)}" />`
        : '',
    ]
      .filter(Boolean)
      .join('\n    ');

    const schemaTag = `${articleMetaTags}\n    <script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>\n  </head>`;
    postHtml = postHtml.replace('</head>', schemaTag);

    fs.writeFileSync(path.join(postDir, 'index.html'), postHtml, 'utf-8');
    console.log(`Generated: dist/blog/${post.slug}/index.html`);
  }

  // Also create a 404.html in dist for GitHub Pages fallback (noindex)
  let notFoundHtml = templateHtml
    .replace(/<title>.*?<\/title>/, '<title>Page Not Found | Keyan</title>')
    .replace(
      /<meta\s+name="robots"\s+content=".*?"\s*\/>/,
      '<meta name="robots" content="noindex, nofollow" />'
    );
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');
  console.log('Generated: dist/404.html (GitHub Pages SPA fallback)');
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

if (process.argv[1] && process.argv[1].endsWith('postbuild-blog.js')) {
  generateStaticHtmlPages();
}
