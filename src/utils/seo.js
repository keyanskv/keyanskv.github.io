const BASE_URL = 'https://keyanskv.github.io';
const DEFAULT_IMAGE = `${BASE_URL}/profile.jpg`;

function setMetaTag(selector, attr, value) {
  if (!value) return;
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attr, value);
  }
}

export function resolveSiteUrl(pathOrUrl) {
  if (!pathOrUrl) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${BASE_URL}${normalized}`;
}

export function updatePageMetadata({
  title,
  description,
  canonical,
  ogType = 'website',
  image = DEFAULT_IMAGE,
  robots = 'index, follow',
}) {
  if (title) {
    document.title = title;
  }

  const canonicalUrl = canonical ? resolveSiteUrl(canonical) : `${BASE_URL}/`;
  const imageUrl = resolveSiteUrl(image);

  setMetaTag('meta[name="description"]', 'content', description);
  setMetaTag('meta[name="robots"]', 'content', robots);
  setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);

  setMetaTag('meta[property="og:type"]', 'content', ogType);
  setMetaTag('meta[property="og:title"]', 'content', title);
  setMetaTag('meta[property="og:description"]', 'content', description);
  setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'content', imageUrl);

  setMetaTag('meta[name="twitter:title"]', 'content', title);
  setMetaTag('meta[name="twitter:description"]', 'content', description);
  setMetaTag('meta[name="twitter:image"]', 'content', imageUrl);
}
