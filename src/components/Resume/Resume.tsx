"use client";

import Link from "next/link";
import { defaultPortfolioData, type PortfolioData } from "@/data/portfolio";
import { DownloadIcon, MailIcon } from "@/components/shared/Icons";
import "./Resume.css";

interface ResumeProps {
  data?: PortfolioData;
}

export const Resume = ({ data = defaultPortfolioData }: ResumeProps) => {
  const {
    profile,
    focusTimeline,
    educationTimeline,
    projects,
    cvSkillGroups,
  } = data;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="page-shell resume-page">
      <div className="resume-topbar">
        <div>
          <span className="resume-eyebrow">Curriculum Vitae</span>
          <h1 className="resume-title">{profile.fullName}</h1>
          <p className="resume-subtitle">
            {profile.role} · {profile.location} · {profile.phone}
          </p>
        </div>

        <div className="resume-actions no-print">
          {profile.cvUrl ? (
            <>
              <a
                href={profile.cvUrl}
                download="Mostafa-Hassan-CV.pdf"
                className="gradient-btn"
              >
                <DownloadIcon size={17} />
                Download PDF CV
              </a>
              <button
                type="button"
                onClick={handlePrint}
                className="black-btn"
              >
                Print Page
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handlePrint}
              className="gradient-btn"
            >
              <DownloadIcon size={17} />
              Print / Save PDF
            </button>
          )}
          <Link href="/contact" className="black-btn">
            <MailIcon size={17} />
            Hire / Contact
          </Link>
        </div>
      </div>

      <section className="resume-summary cosmic-card">
        <h2>Profile</h2>
        <p>{profile.headline}</p>
      </section>

      <div className="resume-columns">
        <section className="resume-section" aria-labelledby="tracks-heading">
          <h2 id="tracks-heading" className="resume-section-heading">
            Engineering Tracks
          </h2>
          <div className="timeline-list">
            {focusTimeline.map((item) => (
              <article key={item.id} className="timeline-card cosmic-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-org">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="edu-heading">
          <h2 id="edu-heading" className="resume-section-heading">
            Education &amp; Key Projects
          </h2>

          <div className="timeline-list">
            {educationTimeline.map((item) => (
              <article key={item.id} className="timeline-card cosmic-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-org">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="certs-list">
            {projects.map((project) => (
              <div key={project.id} className="cert-card cosmic-card">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.tech.slice(0, 4).join(" · ")}</p>
                </div>
                <span className="cert-year">{project.category}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section
        className="resume-skills cosmic-card"
        aria-labelledby="res-skills-heading"
      >
        <h2 id="res-skills-heading">Technical Skills Breakdown</h2>
        <div className="resume-skill-groups">
          {cvSkillGroups.map((group) => (
            <div key={group.title} className="resume-skill-group">
              <h3>{group.title}</h3>
              <div className="resume-skills-chips">
                {group.items.map((item) => (
                  <span key={item} className="resume-skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
