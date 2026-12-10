import type { SkillItem } from "@/data/portfolio";

interface IconProps {
  className?: string;
  size?: number;
}

export function GitHubIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function LinkedInIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function MailIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function PhoneIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function ExternalLinkIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export function ArrowRightIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function DownloadIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

export function CopyIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

export function CheckIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function StarIcon({ className, size = 14 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function CloseIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function SkillIcon({
  iconKey,
  size = 20,
}: {
  iconKey: SkillItem["iconKey"];
  size?: number;
}) {
  switch (iconKey) {
    case "flutter":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14.3 2 4 12.3l3.2 3.2L20.6 2h-6.3z" fill="#54c5f8" />
          <path d="M14.3 11.4 8.8 16.9l3.2 3.2 8.6-8.7h-6.3z" fill="#54c5f8" />
          <path d="M8.8 16.9 12 20.1l2.8 1.9h5.8l-5.6-5.6-6.2.5z" fill="#01579b" />
        </svg>
      );
    case "dart":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.5 6.5 14 3l6.5 6.5v8.5l-3.5 3.5H8.5L3 16V8.5l3.5-2z" fill="#00b4ab" />
          <path d="M6.5 6.5 17 17v4.5H8.5L3 16V8.5l3.5-2z" fill="#0075ba" />
        </svg>
      );
    case "bloc":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5z" />
          <path d="M12 12 20.5 7M12 12v9.5M12 12 3.5 7" />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#61dafb" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61dafb" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "javascript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#f7df1e" />
          <path d="M10.4 16.9c0 1.5-.9 2.2-2.2 2.2-.9 0-1.6-.4-2-.9l1.1-.8c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.9h1.4v4.7zm2.2.5c.4.6 1 1 1.9 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.2l-.5-.2c-1.3-.5-2.2-1.2-2.2-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.5 1.3l-1.2.8c-.3-.5-.7-.7-1.3-.7-.6 0-.9.3-.9.7 0 .5.4.8 1.2 1.1l.5.2c1.5.6 2.4 1.3 2.4 2.7 0 1.5-1.2 2.4-2.8 2.4-1.5 0-2.5-.7-3-1.7l1-.8z" fill="#111" />
        </svg>
      );
    case "htmlcss":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13.5 6-3 12" />
        </svg>
      );
    case "nextjs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#fff" />
          <path d="M9 8v8M9 8l7.8 9.6M15 8v5" stroke="#05050f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3c-3.3 0-3 1.4-3 1.4v2h6.1v1H6.9C4.7 7.4 3 9 3 12s1.6 4.6 3.8 4.6h1.3v-2.1c0-1.6 1.3-2.9 3-2.9h4.8c1.4 0 2.5-1.1 2.5-2.5V5.5C18.4 4.1 15.8 3 12 3z" fill="#3776ab" />
          <path d="M12 21c3.3 0 3-1.4 3-1.4v-2H8.9v-1h8.2c2.2 0 3.9-1.6 3.9-4.6s-1.6-4.6-3.8-4.6h-1.3v2.1c0 1.6-1.3 2.9-3 2.9H8.1c-1.4 0-2.5 1.1-2.5 2.5v3.6C5.6 19.9 8.2 21 12 21z" fill="#ffd343" />
          <circle cx="9.8" cy="5.2" r=".8" fill="#fff" />
          <circle cx="14.2" cy="18.8" r=".8" fill="#fff" />
        </svg>
      );
    case "pytorch":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ee4c2c" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3a8 8 0 1 0 7.7 5.8" />
          <circle cx="15.5" cy="6.5" r="1.3" fill="#ee4c2c" stroke="none" />
          <path d="M12 8v5l3 2" />
        </svg>
      );
    case "opencv":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="2.5" aria-hidden="true">
          <circle cx="12" cy="6.5" r="3" stroke="#ef4444" />
          <circle cx="7" cy="15.5" r="3" stroke="#22c55e" />
          <circle cx="17" cy="15.5" r="3" stroke="#3b82f6" />
        </svg>
      );
    case "mediapipe":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5" r="2" />
          <path d="M5 10l7 2 7-2M12 12v5M12 17l-4 4M12 17l4 4" />
        </svg>
      );
    case "llm":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3.5" fill="#7c3aed" />
        </svg>
      );
    case "fastapi":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#05998b" />
          <path d="M13 5.5 7.5 13h4.2l-.7 5.5L16.5 11h-4.2z" fill="#fff" />
        </svg>
      );
    case "nodejs":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#68a063" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case "postgresql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
          <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
        </svg>
      );
    case "mysql":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        </svg>
      );
    case "sqlite":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9h8M8 13h8M8 17h5" />
        </svg>
      );
    case "pandas":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="4" width="3" height="16" rx="1" fill="#a78bfa" />
          <rect x="10.5" y="7" width="3" height="13" rx="1" fill="#f472b6" />
          <rect x="16" y="4" width="3" height="10" rx="1" fill="#38bdf8" />
          <rect x="16" y="16" width="3" height="4" rx="1" fill="#fbbf24" />
        </svg>
      );
    case "powerbi":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#f59e0b" />
          <rect x="9.8" y="9" width="3.5" height="11" rx="1" fill="#fbbf24" />
          <rect x="15.6" y="4" width="3.5" height="16" rx="1" fill="#fde047" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#38bdf8" aria-hidden="true">
          <path d="M13 6h2.5v2.5H13V6zm-3 0h2.5v2.5H10V6zm0 3h2.5v2.5H10V9zm-3 0h2.5v2.5H7V9zm6 0h2.5v2.5H13V9zm7.8 2.4c-.6-.4-1.8-.5-2.7-.2-.2-1.1-.8-2-1.6-2.5l-.4-.3-.3.4c-.5.8-.7 1.9-.5 2.9.1.4.3.9.6 1.3-.5.2-1.2.4-2.1.4H3.1l-.1.6c-.2 1.7.1 3.4 1 4.7 1 1.4 2.6 2.2 4.8 2.2 4.5 0 8-2.1 9.7-6 .7 0 2.1 0 2.9-1.4.1-.1.3-.5.4-.8l-.6-.7z" />
        </svg>
      );
  }
}
