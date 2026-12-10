import type { Metadata } from "next";
import { About } from "@/components/About/About";
import { getPortfolioData } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "About | Mostafa Hassan",
  description:
    "Learn about Mostafa Hassan's background in Artificial Intelligence, Data Analysis, Flutter, and Full-Stack Engineering.",
};

export default async function AboutPage() {
  const data = await getPortfolioData();
  return <About data={data} />;
}
