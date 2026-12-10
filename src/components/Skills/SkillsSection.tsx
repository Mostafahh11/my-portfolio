"use client";

import { useState } from "react";
import {
  skills as defaultSkills,
  type SkillCategory,
  type SkillItem,
} from "@/data/portfolio";
import { SkillIcon, StarIcon } from "@/components/shared/Icons";
import "./SkillsSection.css";

const categories: SkillCategory[] = [
  "All",
  "AI & ML",
  "Flutter & Web",
  "Backend & DB",
  "Data & BI",
];

interface SkillsSectionProps {
  skills?: SkillItem[];
  showFilters?: boolean;
  title?: string;
  subtitle?: string;
}

export const SkillsSection = ({
  skills = defaultSkills,
  showFilters = true,
  title = "Skills",
  subtitle = "Technologies and tools I use to build intelligent systems and full-stack web products.",
}: SkillsSectionProps) => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section className="skills-section" aria-labelledby="skills-heading">
      <div className="section-header">
        <h2 id="skills-heading" className="section-title">
          {title}
        </h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>

      {showFilters && (
        <div className="skills-filters" role="tablist" aria-label="Filter skills by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${
                activeCategory === category ? "filter-pill--active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="skills-grid">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className={`skill-tile ${skill.featured ? "skill-tile--featured" : ""}`}
            title={`${skill.name} · ${skill.level}`}
          >
            <div className="skill-tile__content">
              <span className="skill-tile__icon">
                <SkillIcon iconKey={skill.iconKey} size={22} />
              </span>
              <span className="skill-tile__name">{skill.name}</span>
            </div>

            {skill.featured && (
              <span className="skill-tile__star" aria-label="Core expertise">
                <StarIcon size={13} />
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
