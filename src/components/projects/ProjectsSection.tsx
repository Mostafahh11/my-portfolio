"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  projects as defaultProjects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import {
  ArrowRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from "@/components/shared/Icons";
import "./project.css";

const categories: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Full-Stack",
  "Flutter & Apps",
  "Data Analysis",
];

interface ProjectsSectionProps {
  projects?: ProjectItem[];
  featuredOnly?: boolean;
  showFilters?: boolean;
  title?: string;
  subtitle?: string;
}

export const ProjectsSection = ({
  projects = defaultProjects,
  featuredOnly = false,
  showFilters = true,
  title = "My Projects",
  subtitle = "Selected AI, Machine Learning, Data Analysis, Flutter, and Full-Stack builds.",
}: ProjectsSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveScreenIdx(0);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const baseList = featuredOnly
    ? projects.filter((item) => item.featured)
    : projects;

  const filteredProjects = baseList.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.shortDescription.toLowerCase().includes(q) ||
      project.tech.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const modalScreens =
    selectedProject?.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : selectedProject
        ? [{ src: selectedProject.image, caption: selectedProject.title }]
        : [];

  const activeScreen =
    modalScreens[activeScreenIdx] ?? modalScreens[0] ?? null;

  return (
    <section className="projects-section" aria-labelledby="projects-heading">
      <div className="section-header">
        <h2 id="projects-heading" className="section-title">
          {title}
        </h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>

      {showFilters && (
        <div className="projects-controls">
          <div
            className="projects-filters"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`project-filter-btn ${
                  activeCategory === category
                    ? "project-filter-btn--active"
                    : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or tech..."
            aria-label="Search projects"
            className="projects-search"
          />
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="projects-empty cosmic-card">
          <p>No projects matched your current filter.</p>
          <button
            type="button"
            className="project-reset-btn"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card cosmic-card"
              onClick={() => openProjectModal(project)}
            >
              <div
                className="project-card__preview"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(project);
                  }
                }}
                aria-label={`Inspect ${project.title}`}
              >
                <div className="project-card__window-bar">
                  <span className="window-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project-card__badge">{project.badge}</span>
                </div>
                <div className="project-card__img-wrap">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1120px) 50vw, 33vw"
                    className="project-card__img"
                  />
                  <div className="project-card__img-overlay">
                    <span className="project-card__overlay-tag">
                      {project.category}
                    </span>
                    {project.gallery && project.gallery.length > 0 && (
                      <span className="project-card__screens-count">
                        {project.gallery.length}{" "}
                        {project.gallery.length === 1 ? "screen" : "screens"}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.shortDescription}</p>

                <div className="project-card__tech">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <button
                    type="button"
                    className="project-action-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProjectModal(project);
                    }}
                  >
                    Case Study &amp; Screens
                  </button>

                  <div className="project-action-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-icon-link"
                        aria-label={`${project.title} GitHub repository`}
                        title="Source Code"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GitHubIcon size={17} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-icon-link"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLinkIcon size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {featuredOnly && (
        <div className="projects-footer-cta">
          <Link href="/projects" className="gradient-btn">
            Explore All {projects.length} Projects
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      )}

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="project-modal cosmic-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal__close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <CloseIcon size={20} />
            </button>

            {activeScreen && (
              <div className="project-modal__gallery">
                <div className="project-modal__stage">
                  <Image
                    src={activeScreen.src}
                    alt={activeScreen.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="project-modal__stage-img"
                  />
                </div>
                <div className="project-modal__stage-bar">
                  <span className="project-modal__category">
                    {selectedProject.category} · {selectedProject.badge}
                  </span>
                  <span className="project-modal__caption">
                    {activeScreen.caption}
                  </span>
                </div>

                {modalScreens.length > 1 && (
                  <div
                    className="project-modal__thumbs"
                    role="tablist"
                    aria-label="Project screenshots"
                  >
                    {modalScreens.map((screen, idx) => (
                      <button
                        key={screen.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeScreenIdx}
                        onClick={() => setActiveScreenIdx(idx)}
                        className={`project-modal__thumb ${
                          idx === activeScreenIdx
                            ? "project-modal__thumb--active"
                            : ""
                        }`}
                        title={screen.caption}
                      >
                        <Image
                          src={screen.src}
                          alt={screen.caption}
                          fill
                          sizes="120px"
                          className="project-modal__thumb-img"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="project-modal__content">
              <h3 id="modal-project-title" className="project-modal__title">
                {selectedProject.title}
              </h3>
              <p className="project-modal__desc">
                {selectedProject.fullDescription}
              </p>

              <div className="project-modal__section">
                <h4>Key Highlights</h4>
                <ul className="project-modal__list">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-modal__section">
                <h4>Tech Stack</h4>
                <div className="project-card__tech">
                  {selectedProject.tech.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(selectedProject.githubUrl || selectedProject.liveUrl) && (
                <div className="project-modal__actions">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="black-btn"
                    >
                      <GitHubIcon size={17} />
                      Source Code
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-btn"
                    >
                      <ExternalLinkIcon size={17} />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
