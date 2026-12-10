"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavBar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export const NavBar = () => {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav aria-label="Main navigation">
      <ul className={styles.links}>
        {links.map((e) => (
          <li key={e.href}>
            <Link
              href={e.href}
              className={isActive(e.href) ? styles.active : ""}
              aria-current={isActive(e.href) ? "page" : undefined}
            >
              {e.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};