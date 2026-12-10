import Link from "next/link";
import { defaultPortfolioData, type PortfolioData } from "@/data/portfolio";
import { SkillsSection } from "@/components/Skills/SkillsSection";
import { ArrowRightIcon } from "@/components/shared/Icons";
import "./About.css";

interface AboutProps {
  data?: PortfolioData;
}

export const About = ({ data = defaultPortfolioData }: AboutProps) => {
  const { profile, pillars, skills } = data;

  return (
    <div className="page-shell about-page">
      <section className="about-hero">
        <div className="about-hero__text">
          <span className="about-eyebrow">About Me</span>
          <h1 className="about-title">
            Engineering intelligent software from{" "}
            <span className="about-title__accent">data to deployment.</span>
          </h1>
          <p className="about-lead">{profile.aboutIntro}</p>

          <div className="about-meta">
            <span>{profile.location}</span>
            <span className="about-meta__dot" aria-hidden="true">
              •
            </span>
            <span>{profile.availability}</span>
          </div>

          <div className="about-actions">
            <Link href="/projects" className="gradient-btn">
              Explore Projects
              <ArrowRightIcon size={16} />
            </Link>
            <Link href="/contact" className="black-btn">
              Contact Me
            </Link>
          </div>
        </div>

        <aside
          className="about-code-card cosmic-card"
          aria-label="Developer summary"
        >
          <div className="about-code-card__header">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="about-code-card__filename">
              mostafa.profile.ts
            </span>
          </div>
          <pre className="about-code-card__pre">
            <code>{`export const developer = {
  name: "${profile.fullName}",
  university: "MTI University (B.Sc. CS)",
  focus: [
    "Flutter Mobile & Desktop Apps",
    "AI, Computer Vision & GenAI / RAG",
    "Data Analysis & Power BI",
    "Next.js, React & FastAPI",
  ],
  stack: ["Flutter", "Python", "PyTorch", "FastAPI", "Next.js"],
  location: "${profile.location}",
};`}</code>
          </pre>
        </aside>
      </section>

      <section className="about-pillars" aria-labelledby="pillars-heading">
        <div className="section-header">
          <h2 id="pillars-heading" className="section-title">
            What I Build
          </h2>
          <p className="section-subtitle">
            Three core disciplines I combine across research, data pipelines,
            and production interfaces.
          </p>
        </div>

        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="pillar-card cosmic-card">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <div className="pillar-card__tags">
                {pillar.tags.map((tag) => (
                  <span key={tag} className="pillar-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="about-skills-wrap">
        <SkillsSection skills={skills} />
      </div>
    </div>
  );
};
