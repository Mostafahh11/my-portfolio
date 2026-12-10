import Link from "next/link";
import { defaultPortfolioData, type PortfolioData } from "@/data/portfolio";
import { MygradientBtn, BlackBtn } from "@/components/shared/buttons/btns";
import { NameAndTitle } from "@/components/Home/Title/Title";
import { SkillsSection } from "@/components/Skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { ArrowRightIcon } from "@/components/shared/Icons";
import "./DashBoard.css";

interface DashBoardProps {
  data?: PortfolioData;
}

export const DashBoard = ({ data = defaultPortfolioData }: DashBoardProps) => {
  const { profile, skills, projects } = data;

  return (
    <div className="home-wrapper">
      <section className="mycontainer" aria-label="Introduction">
        <div className="hero">
          <div className="hero-content">
            <span className="hero-pill">
              <span className="hero-pill__dot" aria-hidden="true" />
              {profile.availability}
            </span>

            <NameAndTitle profile={profile} />

            <div className="hero-btn">
              <MygradientBtn href="/projects" label="View My Work" />
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  download="Mostafa-Hassan-CV.pdf"
                  className="black-btn"
                >
                  Download CV
                </a>
              ) : (
                <BlackBtn href="/resume" label="Download CV" />
              )}
            </div>

            <div className="hero-stats">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <span className="hero-stat__value">{stat.value}</span>
                  <span className="hero-stat__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-block">
        <SkillsSection skills={skills} />
      </div>

      <div className="section-block">
        <ProjectsSection
          projects={projects}
          featuredOnly
          showFilters={false}
          title="My Projects"
          subtitle="Featured work across AI, Machine Learning, Data Science, Flutter, and Full-Stack Engineering."
        />
      </div>

      <section className="section-block" aria-label="Call to action">
        <div className="home-cta cosmic-card">
          <div className="home-cta__text">
            <span className="home-cta__eyebrow">Open for Collaboration</span>
            <h2>Have an AI idea or web product you want to build?</h2>
            <p>
              Let&apos;s turn your concept into a fast, reliable, and intelligent
              application.
            </p>
          </div>
          <div className="home-cta__actions">
            <Link href="/contact" className="gradient-btn">
              Get In Touch
              <ArrowRightIcon size={16} />
            </Link>
            <Link href="/about" className="black-btn">
              More About Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
