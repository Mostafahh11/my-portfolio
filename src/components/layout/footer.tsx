import Link from "next/link";
import { profile as defaultProfile, type ProfileData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/shared/Icons";
import styles from "./footer.module.css";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Dashboard" },
];

interface FooterProps {
  profile?: ProfileData;
}

export const Footer = ({ profile = defaultProfile }: FooterProps) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brand}>
            {profile.brand}
          </Link>
          <p className={styles.tagline}>{profile.role}</p>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={item.href === "/admin" ? false : undefined}
              className={styles.navLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.socials}>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={styles.socialBtn}
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={styles.socialBtn}
          >
            <LinkedInIcon size={17} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className={styles.socialBtn}
          >
            <MailIcon size={17} />
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © 2026 {profile.fullName}. Built with Next.js &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
};
