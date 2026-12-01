import blogPostsData from './blogPosts.json';

// Automatically derive unique categories from published posts
const derivedCategories = Array.from(
  new Set(
    blogPostsData
      .map((post) => (post.category || '').trim())
      .filter(Boolean)
  )
);

export const blogCategories = ['All', ...derivedCategories];
