import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import {
  defaultPortfolioData,
  type ContactMessage,
  type PortfolioData,
} from "@/data/portfolio";
import bundledPortfolioJson from "@/data/portfolio.json";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function normalizePortfolioData(parsed: Partial<PortfolioData>): PortfolioData {
  return {
    profile: { ...defaultPortfolioData.profile, ...(parsed.profile ?? {}) },
    pillars: parsed.pillars ?? defaultPortfolioData.pillars,
    skills: parsed.skills ?? defaultPortfolioData.skills,
    cvSkillGroups: parsed.cvSkillGroups ?? defaultPortfolioData.cvSkillGroups,
    projects: parsed.projects ?? defaultPortfolioData.projects,
    educationTimeline:
      parsed.educationTimeline ?? defaultPortfolioData.educationTimeline,
    focusTimeline: parsed.focusTimeline ?? defaultPortfolioData.focusTimeline,
  };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  "use cache";
  cacheTag("portfolio");
  cacheLife("max");

  try {
    const raw = await fs.readFile(PORTFOLIO_FILE, "utf8");
    return normalizePortfolioData(JSON.parse(raw) as Partial<PortfolioData>);
  } catch {
    return normalizePortfolioData(
      bundledPortfolioJson as Partial<PortfolioData>
    );
  }
}

export async function writePortfolioData(data: PortfolioData): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    PORTFOLIO_FILE,
    `${JSON.stringify(data, null, 2)}\n`,
    "utf8"
  );
}

export async function readContactMessages(): Promise<ContactMessage[]> {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch {
    return [];
  }
}

export async function writeContactMessages(
  messages: ContactMessage[]
): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(
    MESSAGES_FILE,
    `${JSON.stringify(messages, null, 2)}\n`,
    "utf8"
  );
}
