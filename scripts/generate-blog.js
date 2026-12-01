import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.resolve(process.cwd(), 'src/content/blog');
const OUTPUT_DATA_FILE = path.resolve(process.cwd(), 'src/data/blogPosts.json');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const SITEMAP_FILE = path.resolve(PUBLIC_DIR, 'sitemap.xml');
const BASE_URL = 'https://keyanskv.github.io';

function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const wordCount = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
}

function extractHeadings(markdown) {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const rawText = match[2].trim();
    // Generate clean anchor slug
    const id = rawText
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');

    headings.push({
      id,
      text: rawText,
      level,
    });
  }

  return headings;
}

function collectMarkdownFiles(dir, baseDir = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(fullPath, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(path.relative(baseDir, fullPath).split(path.sep).join('/'));
    }
  }

  return files.sort();
}

export function generateBlogData() {
  console.log('Generating blog metadata from markdown sources...');

  if (!fs.existsSync(CONTENT_DIR)) {
    console.warn(`Content directory not found at ${CONTENT_DIR}`);
    return [];
  }

  const files = collectMarkdownFiles(CONTENT_DIR);
  const posts = [];
  const slugs = new Set();

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data: frontmatter, content: markdownBody } = matter(content);

    // Validation checks
    if (!frontmatter.title || typeof frontmatter.title !== 'string') {
      throw new Error(`File ${file} is missing a valid 'title' in frontmatter.`);
    }

    if (!frontmatter.slug || typeof frontmatter.slug !== 'string') {
      throw new Error(`File ${file} is missing a valid 'slug' in frontmatter.`);
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.slug)) {
      throw new Error(
        `File ${file} has an invalid 'slug' ('${frontmatter.slug}'). Use lowercase letters, numbers, and hyphens only.`
      );
    }

    if (slugs.has(frontmatter.slug)) {
      throw new Error(`Duplicate slug detected: '${frontmatter.slug}' in file ${file}`);
    }
    slugs.add(frontmatter.slug);

    if (!frontmatter.description || typeof frontmatter.description !== 'string') {
      throw new Error(`File ${file} is missing a valid 'description' in frontmatter.`);
    }

    if (!frontmatter.date || isNaN(Date.parse(frontmatter.date))) {
      throw new Error(`File ${file} has an invalid or missing 'date': ${frontmatter.date}`);
    }

    if (frontmatter.updated !== undefined && isNaN(Date.parse(frontmatter.updated))) {
      throw new Error(`File ${file} has an invalid 'updated' date: ${frontmatter.updated}`);
    }

    if (frontmatter.category !== undefined && typeof frontmatter.category !== 'string') {
      throw new Error(`File ${file} has an invalid 'category' (must be a string).`);
    }

    if (
      frontmatter.tags !== undefined &&
      (!Array.isArray(frontmatter.tags) || frontmatter.tags.some((t) => typeof t !== 'string'))
    ) {
      throw new Error(`File ${file} has invalid 'tags' (must be an array of strings).`);
    }

    if (frontmatter.featured_image !== undefined) {
      if (typeof frontmatter.featured_image !== 'string' || !frontmatter.featured_image.trim()) {
        throw new Error(`File ${file} has an invalid 'featured_image' (must be a non-empty string).`);
      }
      if (
        !frontmatter.featured_image_alt ||
        typeof frontmatter.featured_image_alt !== 'string' ||
        !frontmatter.featured_image_alt.trim()
      ) {
        throw new Error(
          `File ${file} sets 'featured_image' and must also provide 'featured_image_alt' for accessibility and SEO.`
        );
      }
    }

    // Only process published posts
    if (frontmatter.published === false) {
      console.log(`Skipping draft/unpublished post: ${file}`);
      continue;
    }

    const readingTime = calculateReadingTime(markdownBody);
    const headings = extractHeadings(markdownBody);

    posts.push({
      ...frontmatter,
      category: (frontmatter.category || 'General').trim(),
      tags: frontmatter.tags || [],
      slug: frontmatter.slug,
      readingTime,
      headings,
      content: markdownBody,
      file,
    });
  }

  // Sort posts by date descending (newest first)
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Ensure output directory exists
  const outputDir = path.dirname(OUTPUT_DATA_FILE);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_DATA_FILE, JSON.stringify(posts, null, 2), 'utf-8');
  console.log(`Successfully generated ${posts.length} published blog posts -> ${OUTPUT_DATA_FILE}`);

  // Generate / Update Sitemap XML
  generateSitemap(posts);

  return posts;
}

function generateSitemap(posts) {
  console.log('Updating sitemap.xml...');
  const sitemapEntries = [
    {
      loc: `${BASE_URL}/`,
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      loc: `${BASE_URL}/blog/`,
      changefreq: 'daily',
      priority: '0.9',
    },
    ...posts.map((post) => ({
      loc: `${BASE_URL}/blog/${post.slug}/`,
      lastmod: post.updated || post.date,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ];

  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map((entry) => {
      let item = '  <url>\n';
      item += `    <loc>${entry.loc}</loc>\n`;
      if (entry.lastmod) {
        item += `    <lastmod>${entry.lastmod}</lastmod>\n`;
      }
      item += `    <changefreq>${entry.changefreq}</changefreq>\n`;
      item += `    <priority>${entry.priority}</priority>\n`;
      item += '  </url>';
      return item;
    }),
    '</urlset>',
  ];

  if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  }

  fs.writeFileSync(SITEMAP_FILE, xmlLines.join('\n') + '\n', 'utf-8');
  console.log(`Updated ${SITEMAP_FILE} with ${sitemapEntries.length} URLs.`);
}

// Allow direct execution
if (process.argv[1] && process.argv[1].endsWith('generate-blog.js')) {
  generateBlogData();
}
