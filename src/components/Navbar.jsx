
import { useState, useEffect } from 'react';
import { GithubIcon } from './BrandIcons';
import { navLinks, personal } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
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
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  const renderLinks = () =>
    navLinks.map(link => {
      const id = link.href.replace('#', '');
      const isActive = activeSection === id;

      return (
        <a
          key={link.href}
          href={link.href}
          className={`nav-link${isActive ? ' active' : ''}`}
          aria-current={isActive ? 'location' : undefined}
          onClick={closeMobileMenu}
        >
          {link.label}
        </a>
      );
    });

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
            onClick={closeMobileMenu}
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
