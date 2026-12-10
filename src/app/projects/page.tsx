import type { Metadata } from "next";
import Projects from "@/components/projects/projects";
import { getPortfolioData } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "Projects | Mostafa Hassan",
  description:
    "Explore AI, Machine Learning, Data Analysis, Flutter, and Full-Stack projects built by Mostafa Hassan.",
};

export default async function ProjectsPage() {
  const data = await getPortfolioData();
  return <Projects projects={data.projects} />;
}
