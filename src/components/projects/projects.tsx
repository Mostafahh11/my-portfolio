import { projects as defaultProjects, type ProjectItem } from "@/data/portfolio";
import { ProjectsSection } from "./ProjectsSection";

interface ProjectsProps {
  projects?: ProjectItem[];
}

export default function Projects({ projects = defaultProjects }: ProjectsProps) {
  return (
    <div className="page-shell">
      <ProjectsSection
        projects={projects}
        featuredOnly={false}
        showFilters={true}
        title="My Projects"
        subtitle="A complete showcase of my AI, Machine Learning, Data Analysis, Flutter, and Full-Stack projects."
      />
    </div>
  );
}
