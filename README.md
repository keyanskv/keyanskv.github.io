# Keyan — Developer Portfolio & Technical Blog

Production Website: [https://keyanskv.github.io/](https://keyanskv.github.io/)

A modern, fast, responsive personal developer portfolio and Markdown-powered technical blog built with React 19, Vite, and Lucide icons, hosted completely statically on GitHub Pages.

---

## Features

- **Personal Portfolio**: Sections for Hero, About, Skills, Experience, Projects, Security research, Open Source contributions, Education, Certifications, and Continuous Learning.
- **Enhanced Contact Form**:
  - Full name, email, subject, and message fields with live client-side validation.
  - Honeypot anti-spam field.
  - Optional Formspree backend integration via environment variables.
  - Graceful fallback with direct email link if unconfigured or on failure.
  - Preserves entered data on failure and prevents duplicate submissions.
- **Static Markdown Technical Blog**:
  - Zero backend/server requirement; 100% static hosting on GitHub Pages.
  - Frontmatter-driven articles stored in `src/content/blog/*.md`.
  - Categories, tags, reading time calculation, and table of contents generation.
  - Instant live client-side search across titles, descriptions, and tags.
  - Category filtering and pagination.
  - Code syntax highlighting for Bash, Python, JavaScript, Docker, YAML, and JSON.
  - Social sharing and related articles suggestions.
- **Static SEO & Crawlability**:
  - Pre-generated static HTML pages for each article: `/blog/` and `/blog/:slug/`.
  - Direct URL access and browser refreshes work natively on GitHub Pages without 404s.
  - Canonical links, Open Graph, Twitter Cards, and schema.org `BlogPosting` + `BreadcrumbList` structured data.
  - Automated `sitemap.xml` generation during builds.
- **Logging & Analytics**:
  - Existing privacy-friendly telemetry logger (`src/utils/logger.js`) preserved and integrated with blog events (`blog_index_view`, `blog_post_view`).

---

## Project Structure

```text
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml               # Auto-updated during build
├── scripts/
│   ├── generate-blog.js          # Prebuild: parses markdown, creates blogPosts.json & sitemap.xml
│   └── postbuild-blog.js         # Postbuild: generates static HTML pages for each article
├── src/
│   ├── components/
│   │   ├── blog/
│   │   │   ├── BlogCard.jsx
│   │   │   ├── BlogCategories.jsx
│   │   │   ├── BlogPagination.jsx
│   │   │   ├── BlogSearch.jsx
│   │   │   └── RelatedPosts.jsx
│   │   ├── contact/
│   │   │   └── ContactForm.jsx
│   │   ├── Navbar.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ... (portfolio sections)
│   ├── content/
│   │   └── blog/
│   │       ├── docker-beginners-guide.md
│   │       ├── introduction-to-networking.md
│   │       └── linux-command-line.md
│   ├── data/
│   │   ├── blogCategories.js
│   │   ├── blogPosts.json        # Auto-generated from markdown
│   │   └── portfolio.js
│   ├── pages/
│   │   ├── Blog.jsx
│   │   └── BlogPost.jsx
│   ├── App.jsx
│   └── index.css
├── .env.example
└── package.json
```

---

## Setup & Local Development

### 1. Prerequisites
- Node.js 18+ (Node.js 20+ recommended)
- npm

### 2. Installation
```bash
npm install
```

### 3. Environment Configuration
Copy the example environment configuration:
```bash
cp .env.example .env
```
Edit `.env` to configure your Formspree endpoint (optional):
```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
```

### 4. Running Locally
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

---

## Contact Form Configuration

The contact form uses Formspree for handling submissions without a custom backend server:

1. Create a free account at [formspree.io](https://formspree.io/).
2. Create a new form and copy the endpoint URL (e.g. `https://formspree.io/f/mwpkxyz`).
3. Set `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/mwpkxyz` in `.env` (or in GitHub Actions Secrets if building in CI/CD).
4. If `VITE_FORMSPREE_ENDPOINT` is not set or left as the placeholder, the form gracefully displays a configuration notice and provides a direct `mailto:` link to Keyan's email address.

---

## How to Create and Publish a Blog Post

### 1. Create a Markdown File
Create a new file in `src/content/blog/your-article-slug.md`.

### 2. Frontmatter Schema
Every article requires YAML frontmatter at the beginning of the file:

```markdown
---
title: "Your Post Title Here"
slug: "your-article-slug"
description: "A concise summary of the article for SEO and cards."
date: "2026-11-28"
updated: "2026-11-28"
category: "Linux"
tags:
  - Linux
  - Bash
  - Sysadmin
featured: false
published: true
author: "Keyan"
---

# Your Post Title Here

Write your technical content in standard Markdown.
```

### Frontmatter Fields:
- `title` *(string, required)*: The title of the article.
- `slug` *(string, required)*: Unique URL slug (`/blog/[slug]/`). Must not contain duplicate slugs.
- `description` *(string, required)*: 1–2 sentence description used for cards and meta tags.
- `date` *(YYYY-MM-DD, required)*: Original publication date.
- `updated` *(YYYY-MM-DD, optional)*: Last modified date.
- `category` *(string, required)*: One of `Linux`, `DevOps`, `Cybersecurity`, `Networking`, `Web Development`, `Programming`, `Tutorials`, `Learning Journey`.
- `tags` *(array of strings)*: Keyword tags for search and categorization.
- `featured` *(boolean)*: If `true`, the post is highlighted in the hero banner.
- `published` *(boolean)*: Set to `false` for drafts. Drafts are excluded from the site, sitemap, and static HTML builds.
- `author` *(string)*: Name of author (defaults to Keyan).

### 3. Build and Preview
Run the build command to generate the static files and verify:
```bash
npm run build
npm run preview
```

---

## Static HTML & Sitemap Generation

1. **Prebuild (`scripts/generate-blog.js`)**:
   - Reads and validates all `.md` files in `src/content/blog/`.
   - Computes reading times and table of contents heading anchors.
   - Outputs compiled data to `src/data/blogPosts.json`.
   - Generates and writes `public/sitemap.xml` with all published articles.
2. **Build (`vite build`)**:
   - Bundles the React application into `dist/`.
3. **Postbuild (`scripts/postbuild-blog.js`)**:
   - Generates static directory structures in `dist/blog/index.html` and `dist/blog/:slug/index.html`.
   - Injects canonical links, unique `<title>`, Open Graph tags, Twitter Card tags, and schema.org `BlogPosting` + `BreadcrumbList` JSON-LD.
   - Generates `dist/404.html` for GitHub Pages SPA routing fallback.

---

## Deployment to GitHub Pages

Because the project outputs pre-rendered static HTML for every route into `dist/`:
- When using GitHub Actions (configured in `.github/workflows/`), the workflow runs `npm run build` and deploys `dist/`.
- Every URL (`https://keyanskv.github.io/`, `https://keyanskv.github.io/blog/`, and `https://keyanskv.github.io/blog/:slug/`) resolves directly with zero server-side redirects or 404 errors.

---

## License

MIT License. See [LICENSE](LICENSE) for details.
