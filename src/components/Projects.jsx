import {
  CheckSquare, QrCode, Package, ListTodo, Database, Lock, Bot, ExternalLink,
  ScanSearch, ServerCog, Atom, BookOpen
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

// Map icon string names from data to Lucide components
const ICONS = { CheckSquare, QrCode, Package, ListTodo, Database, Lock, Bot, ScanSearch, ServerCog, Atom };

const featured = projects.filter(p => p.featured);
const other = projects.filter(p => !p.featured);

function ProjectCard({ project, large = false, onNavigate }) {
  const Icon = ICONS[project.icon] ?? Package;
  const isAnsibleProject = project.name.toLowerCase().includes('ansible');

  return (
    <article className="project-card">
      <div className="project-card__header">
        <div className="project-card__icon-wrap" aria-hidden="true">
          <Icon size={20} />
        </div>
        <h3 className="project-card__name">{project.name}</h3>
      </div>

      <p className="project-card__desc">{project.description}</p>

      {/* Feature tags — only for featured cards with features */}
      {large && project.features.length > 0 && (
        <div className="project-card__features" aria-label="Features">
          {project.features.map(f => (
            <span key={f} className="feature-tag">{f}</span>
          ))}
        </div>
      )}

      {/* Tech stack */}
      <div className="project-tech">
        {(project.tech ?? []).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      {/* Actions */}
      <div className="project-card__actions">
        <a
          className="btn btn-ghost btn-sm"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.name} on GitHub`}
        >
          <GithubIcon size={14} />
          View Source
        </a>
        {project.demoUrl && (
          <a
            className="btn btn-secondary btn-sm"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} demo`}
          >
            <ExternalLink size={14} />
            Demo
          </a>
        )}
        {isAnsibleProject && (
          <a
            className="btn btn-secondary btn-sm"
            href="/blog/day-01-setup-and-lab/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/blog/day-01-setup-and-lab/');
              }
            }}
            aria-label="Read the 7-Day Ansible Challenge blog series"
          >
            <BookOpen size={14} />
            Ansible Guide
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects({ onNavigate }) {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section bg-alt" ref={ref} aria-labelledby="projects-heading">
      <div className="container">
        <p className="section-label reveal">Portfolio</p>
        <h2 id="projects-heading" className="section-title reveal">Featured Projects</h2>
        <p className="section-desc reveal">
          Explore my software development projects, including Python applications,
          machine learning experiments, Linux automation with Ansible, and
          explorations of quantum computing. Each project highlights practical
          problem-solving and hands-on experience with modern technologies.
        </p>

        {/* Featured */}
        <div className="projects__featured">
          {featured.map((project, i) => (
            <div key={project.name} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <ProjectCard project={project} large onNavigate={onNavigate} />
            </div>
          ))}
        </div>

        {/* Other projects */}
        <p className="projects__other-label reveal">Other Projects</p>
        <div className="projects__grid">
          {other.map((project, i) => (
            <div key={project.name} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <ProjectCard project={project} onNavigate={onNavigate} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
