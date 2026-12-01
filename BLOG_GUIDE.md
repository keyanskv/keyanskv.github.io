# Blog Publishing Guide

This guide explains how to create, update, preview, and publish blog posts on your portfolio website. You only need to create or edit **one Markdown file** — the build system automatically generates the blog listing, article page, SEO metadata, structured data, and sitemap.

---

## 1. Where Blog Posts Are Stored

All blog posts live inside:

```text
src/content/blog/
```

You can place `.md` files directly inside `src/content/blog/` or organize them into topic subfolders (for example, `src/content/blog/ansible/`).

```text
src/content/blog/
├── ansible/
│   ├── day-01-setup-and-lab.md
│   └── ...
└── my-new-post.md
```

---

## 2. How to Create a New Blog Post (Step-by-Step)

1. **Create a new Markdown file** inside `src/content/blog/` (or a subfolder), e.g. `src/content/blog/linux-networking-guide.md`.
2. **Add the frontmatter metadata** at the very top of the file (between `---` lines).
3. **Write your article** in standard Markdown below the frontmatter.
4. **Add a featured image** (optional) inside `public/images/blog/` and reference it in frontmatter.
5. **Set `published: true`** when ready to publish (or `published: false` to keep it as a draft).
6. **Test locally and deploy** by pushing to `main`.

You do **not** need to edit React components, routes, `blogCategories.js`, `blogPosts.json`, or `sitemap.xml` manually.

---

## 3. Frontmatter Reference

Copy this template to the top of your new `.md` file:

```yaml
---
title: "Your Article Title"
slug: "your-article-slug"
description: "A clear 1-2 sentence summary shown on blog cards and search results."
date: "2026-12-01"
updated: "2026-12-01"
author: "Keyan"
category: "DevOps"
tags:
  - Linux
  - Automation
featured_image: "/images/blog/your-image.webp"
featured_image_alt: "Short description of the image for accessibility and SEO"
featured: false
published: true
---
```

### Field Details

- **`title`** *(required)*: Main headline of the article.
- **`slug`** *(required, unique)*: URL path under `/blog/<slug>/`. Use lowercase letters, numbers, and hyphens only (e.g. `linux-networking-guide`). Duplicate slugs are rejected during build.
- **`description`** *(required)*: Summary used on blog cards, `<meta name="description">`, and social previews.
- **`date`** *(required)*: Publication date in `YYYY-MM-DD` format.
- **`updated`** *(optional)*: Last updated date in `YYYY-MM-DD` format.
- **`author`** *(optional)*: Defaults to `Keyan`.
- **`category`** *(optional)*: Grouping label (e.g. `Ansible`, `Linux`, `DevOps`, `Cybersecurity`, `Networking`). Category filter buttons on `/blog/` are generated automatically from published posts.
- **`tags`** *(optional)*: List of keyword tags for search and display.
- **`featured_image`** *(optional)*: Path to an image in `public/` (e.g. `/images/blog/cover.webp`).
- **`featured_image_alt`** *(required if `featured_image` is set)*: Descriptive alt text for screen readers and image SEO.
- **`featured`** *(optional)*: Set `true` to highlight the post in the featured hero banner on `/blog/`.
- **`published`** *(optional, default `true`)*: Set `false` to save as a draft.
- **`seo_title`** *(optional)*: Custom `<title>` tag if you want the browser/search title to differ from `title`.
- **`canonical_url`** *(optional)*: Custom canonical URL if republishing content from elsewhere.

---

## 4. Adding Featured Images

1. Save your optimized image (`.webp`, `.jpg`, or `.png`) in `public/images/blog/`, e.g. `public/images/blog/ansible-guide.webp`.
2. In your post's frontmatter, add:
   ```yaml
   featured_image: "/images/blog/ansible-guide.webp"
   featured_image_alt: "Diagram showing Ansible managing Linux servers over SSH"
   ```
3. The thumbnail appears automatically on the blog listing card, at the top of the article page, and in Open Graph / Twitter / Schema.org metadata.

---

## 5. Categories and Tags

- **Categories**: Any category name you use in a published post automatically appears as a filter button on `/blog/`. Keep category names consistent (e.g. `Ansible`, `Linux`, `DevOps`, `Cybersecurity`, `Networking`).
- **Tags**: Add 3–5 relevant tags under `tags:` to help readers search and discover related topics.

---

## 6. Publishing vs. Saving a Draft

- **Publish a post**: Set `published: true` (or omit `published`).
- **Save as a draft**: Set `published: false`.
  Draft posts are automatically excluded from:
  - `src/data/blogPosts.json`
  - `/blog/` listing, categories, search, and related posts
  - `public/sitemap.xml`
  - Static HTML pages in `dist/blog/`

---

## 7. Updating an Existing Post

1. Open the post's `.md` file in `src/content/blog/`.
2. Edit the Markdown content or metadata.
3. Update the `updated: "YYYY-MM-DD"` field in frontmatter.
4. Run `npm run build` (or push to `main`). The updated date is reflected on the page, in Schema.org `dateModified`, and in `sitemap.xml` `<lastmod>`.

---

## 8. How SEO Metadata & Sitemap Updates Work Automatically

When `npm run dev` or `npm run build` runs:

1. **`scripts/generate-blog.js`** reads all published `.md` files in `src/content/blog/` (including subfolders), validates frontmatter, extracts headings for the Table of Contents, calculates reading time, writes `src/data/blogPosts.json`, and updates `public/sitemap.xml`.
2. **`vite build`** compiles the React application into `dist/`.
3. **`scripts/postbuild-blog.js`** generates static HTML files at `dist/blog/index.html` and `dist/blog/<slug>/index.html` with unique `<title>`, `<meta name="description">`, canonical `<link>`, Open Graph, Twitter Card tags, and Schema.org `BlogPosting` + `BreadcrumbList` JSON-LD.

---

## 9. Testing Locally

Start the development server (automatically regenerates blog data):

```bash
npm run dev
```

Run a full production build and preview the generated static site:

```bash
npm run build
npm run preview
```

Run the linter before committing:

```bash
npm run lint
```
