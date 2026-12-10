import type { Metadata } from "next";
import { Resume } from "@/components/Resume/Resume";
import { getPortfolioData } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "Resume | Mostafa Hassan",
  description:
    "Experience, education, projects, and technical skills of Mostafa Hassan.",
};

export default async function ResumePage() {
  const data = await getPortfolioData();
  return <Resume data={data} />;
}
