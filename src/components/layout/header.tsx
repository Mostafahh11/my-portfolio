import Link from "next/link";
import { profile as defaultProfile, type ProfileData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/shared/Icons";
import { NavBar } from "./NavBar/NavBar";
import styles from "./header.module.css";

interface HeaderProps {
  profile?: ProfileData;
}

export const Header = ({ profile = defaultProfile }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="Go to homepage">
        {profile.brand}
      </Link>

      <div className={styles.navPill}>
        <NavBar />
      </div>

      <div className={styles.socials} aria-label="Social links">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={styles.socialLink}
        >
          <GitHubIcon size={18} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={styles.socialLink}
        >
          <LinkedInIcon size={18} />
        </a>
        <Link
          href="/contact"
          aria-label="Contact page"
          className={styles.socialLink}
        >
          <MailIcon size={18} />
        </Link>
      </div>
    </header>
  );
};
