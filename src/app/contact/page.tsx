import type { Metadata } from "next";
import { Contact } from "@/components/Contact/Contact";
import { getPortfolioData } from "@/lib/portfolio-store";

export const metadata: Metadata = {
  title: "Contact | Mostafa Hassan",
  description:
    "Reach out to Mostafa Hassan for Mobile, AI engineering, data analysis, or full-stack web projects.",
};

export default async function ContactPage() {
  const data = await getPortfolioData();
  return <Contact profile={data.profile} />;
}
