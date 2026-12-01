import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Security from './components/Security';
import OpenSource from './components/OpenSource';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Learning from './components/Learning';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { logEvent } from './utils/logger';
import { updatePageMetadata } from './utils/seo';

const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

function parseRoute(path) {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') {
    return { page: 'home', slug: null };
  }
  if (clean === '/blog') {
    return { page: 'blog', slug: null };
  }
  const match = clean.match(/^\/blog\/([^/]+)$/);
  if (match) {
    return { page: 'blog-post', slug: match[1] };
  }
  return { page: 'home', slug: null };
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);

  useEffect(() => {
    // Log a page visit when app mounts
    logEvent("page_view");

    const onPopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (toPath) => {
    if (toPath === window.location.pathname) return;
    window.history.pushState({}, '', toPath);
    setCurrentPath(toPath);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const route = parseRoute(currentPath);

  useEffect(() => {
    if (route.page === 'home') {
      updatePageMetadata({
        title: 'Keyan | Software Developer, Linux, DevOps & Cybersecurity',
        description:
          'Portfolio and technical blog of Keyan — software developer building with Python, React, Flutter, Linux automation (Ansible & Docker), networking, and cybersecurity research.',
        canonical: '/',
        ogType: 'website',
      });
    }
  }, [route.page]);

  return (
    <>
      {/* Subtle background grid (fixed, decorative) */}
      <div className="bg-grid" aria-hidden="true" />

      <Navbar currentRoute={route.page} onNavigate={navigate} />

      <main>
        {route.page === 'home' && (
          <>
            <Hero />
            <div className="section-divider" />
            <About />
            <div className="section-divider" />
            <Skills />
            <div className="section-divider" />
            <Experience />
            <div className="section-divider" />
            <Projects onNavigate={navigate} />
            <div className="section-divider" />
            <Security />
            <div className="section-divider" />
            <OpenSource />
            <div className="section-divider" />
            <Education />
            <div className="section-divider" />
            <Certifications />
            <div className="section-divider" />
            <Learning onNavigate={navigate} />
            <div className="section-divider" />
            <Contact />
          </>
        )}

        {route.page === 'blog' && (
          <Suspense fallback={<div className="blog-page container">Loading articles...</div>}>
            <Blog onNavigate={navigate} />
          </Suspense>
        )}

        {route.page === 'blog-post' && (
          <Suspense fallback={<div className="blog-article-page container">Loading article...</div>}>
            <BlogPost slug={route.slug} onNavigate={navigate} />
          </Suspense>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </>
  );
}
