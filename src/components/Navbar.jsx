import { useState, useEffect } from 'react';
import { GithubIcon } from './BrandIcons';
import { navLinks, personal } from '../data/portfolio';

export default function Navbar({ currentRoute = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') return;

    const sectionIds = navLinks.map(link => link.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, [currentRoute]);

  const closeMobileMenu = () => setMobileOpen(false);

  const handleLinkClick = (e, href) => {
    closeMobileMenu();

    // If it's the Blog link
    if (href === '/blog/' || href === '/blog') {
      e.preventDefault();
      if (onNavigate) {
        onNavigate('/blog/');
      } else {
        window.history.pushState({}, '', '/blog/');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
      return;
    }

    // If it's a section anchor link (#about) but we are on blog page, navigate to /#about
    if (href.startsWith('#') && currentRoute !== 'home') {
      e.preventDefault();
      if (onNavigate) {
        onNavigate('/');
        setTimeout(() => {
          const target = document.querySelector(href);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.history.pushState({}, '', `/${href}`);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    }
  };

  const handleLogoClick = (e) => {
    closeMobileMenu();
    if (currentRoute !== 'home') {
      e.preventDefault();
      if (onNavigate) {
        onNavigate('/');
      } else {
        window.history.pushState({}, '', '/');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    }
  };

  const renderLinks = () => {
    const allLinks = [
      ...navLinks,
      { label: 'Blog', href: '/blog/' },
    ];

    return allLinks.map(link => {
      const isBlogLink = link.href === '/blog/' || link.href === '/blog';
      let isActive = false;

      if (isBlogLink) {
        isActive = currentRoute === 'blog' || currentRoute === 'blog-post';
      } else if (currentRoute === 'home') {
        const id = link.href.replace('#', '');
        isActive = activeSection === id;
      }

      return (
        <a
          key={link.href}
          href={link.href}
          className={`nav-link${isActive ? ' active' : ''}`}
          aria-current={isActive ? 'location' : undefined}
          onClick={(e) => handleLinkClick(e, link.href)}
        >
          {link.label}
        </a>
      );
    });
  };

  return (
    <>
      <nav
        className={`navbar${scrolled ? ' scrolled' : ''}`}
        aria-label="Main navigation"
      >
        <div className="container">
          <a
            className="nav-logo"
            href="#home"
            aria-label="Keyan - Home"
            onClick={handleLogoClick}
          >
            {'<'}<span>keyanskv</span>{' />'}
          </a>

          <div className="nav-links">
            {renderLinks()}

            <a
              className="btn btn-primary btn-sm nav-cta"
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={14} />
              View GitHub
            </a>
          </div>

          <button
            className={`nav-hamburger${mobileOpen ? ' open' : ''}`}
            onClick={() => setMobileOpen(open => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <nav
        id="mobile-navigation"
        className={`nav-mobile${mobileOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        {renderLinks()}

        <a
          className="btn btn-primary btn-sm nav-cta"
          href={personal.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon size={14} />
          View GitHub
        </a>
      </nav>
    </>
  );
}
