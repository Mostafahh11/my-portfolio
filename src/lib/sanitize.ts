import {
  defaultPortfolioData,
  type PortfolioData,
  type ProjectItem,
} from "@/data/portfolio";

export function sanitizeUrl(
  value: string | undefined,
  options: { allowRelative?: boolean } = {}
): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;

  if (options.allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function sanitizePortfolioData(raw: unknown): PortfolioData {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid portfolio payload.");
  }

  const input = raw as Partial<PortfolioData>;
  if (!input.profile || !Array.isArray(input.projects) || !Array.isArray(input.skills)) {
    throw new Error("Portfolio payload is missing required sections.");
  }

  const safeProfile = {
    ...defaultPortfolioData.profile,
    ...input.profile,
    github:
      sanitizeUrl(input.profile.github) ?? defaultPortfolioData.profile.github,
    linkedin:
      sanitizeUrl(input.profile.linkedin) ??
      defaultPortfolioData.profile.linkedin,
    cvUrl: sanitizeUrl(input.profile.cvUrl, { allowRelative: true }),
    stats: Array.isArray(input.profile.stats)
      ? input.profile.stats.slice(0, 8)
      : defaultPortfolioData.profile.stats,
  };

  const safeProjects: ProjectItem[] = input.projects.map((proj) => ({
    ...proj,
    image:
      sanitizeUrl(proj.image, { allowRelative: true }) ?? "/images/1.jpg",
    githubUrl: sanitizeUrl(proj.githubUrl),
    liveUrl: sanitizeUrl(proj.liveUrl),
    gallery: Array.isArray(proj.gallery)
      ? proj.gallery
          .map((screen) => {
            const safeSrc = sanitizeUrl(screen.src, { allowRelative: true });
            if (!safeSrc) return null;
            return { src: safeSrc, caption: String(screen.caption ?? "") };
          })
          .filter((item): item is { src: string; caption: string } => item !== null)
      : undefined,
  }));

  return {
    profile: safeProfile,
    pillars: Array.isArray(input.pillars)
      ? input.pillars
      : defaultPortfolioData.pillars,
    skills: input.skills,
    cvSkillGroups: Array.isArray(input.cvSkillGroups)
      ? input.cvSkillGroups
      : defaultPortfolioData.cvSkillGroups,
    projects: safeProjects,
    educationTimeline: Array.isArray(input.educationTimeline)
      ? input.educationTimeline
      : defaultPortfolioData.educationTimeline,
    focusTimeline: Array.isArray(input.focusTimeline)
      ? input.focusTimeline
      : defaultPortfolioData.focusTimeline,
  };
}
