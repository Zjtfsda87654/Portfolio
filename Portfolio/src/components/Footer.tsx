import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { siteConfig } from "../config";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Client Projects", href: "#client-projects" },
  { label: "Company Projects", href: "#company-projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line-soft)] py-14">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-ink)]">
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[var(--color-ink-faint)]">
            Full Stack Developer • AI • Automation
          </p>
          <div className="mt-5 flex items-center gap-4 text-[var(--color-ink-dim)]">
            {siteConfig.github && (
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[var(--color-cyan)]">
                <FaGithub size={18} />
              </a>
            )}
            {siteConfig.linkedin && (
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[var(--color-cyan)]">
                <FaLinkedin size={18} />
              </a>
            )}
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="hover:text-[var(--color-cyan)]">
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 font-mono text-xs text-[var(--color-ink-dim)] sm:grid-cols-3">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[var(--color-cyan)]">
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container-page mt-10 border-t border-[var(--color-line-soft)] pt-6">
        <p className="font-mono text-xs text-[var(--color-ink-faint)]">
          © 2026 {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
