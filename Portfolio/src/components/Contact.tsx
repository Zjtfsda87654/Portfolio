import { motion } from "framer-motion";
import type { ComponentType } from "react";
import { Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SectionHeading } from "./ui/SectionHeading";
import { NetworkCanvas } from "./ui/NetworkCanvas";
import { siteConfig } from "../config";

function ContactLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: ComponentType<{ size?: number }>;
  label: string;
}) {
  if (!href) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[var(--color-line-soft)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink-faint)]"
        title={`${label} coming soon`}
      >
        <Icon size={16} />
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]"
    >
      <Icon size={16} />
      {label}
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 opacity-40">
        <NetworkCanvas className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(69,224,224,0.14),transparent)]" />

      <div className="container-page relative">
        <SectionHeading
          index="12"
          slug="contact"
          title="Let's Build Something Great"
          align="center"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-4 max-w-xl text-center text-[var(--color-ink-dim)]"
        >
          Have a project, product idea, or opportunity? Let's connect and
          build something impactful.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <ContactLink
            href={siteConfig.email ? `mailto:${siteConfig.email}` : ""}
            icon={Mail}
            label="Email Me"
          />
          <ContactLink href={siteConfig.linkedin} icon={FaLinkedin} label="LinkedIn" />
          <ContactLink href={siteConfig.github} icon={FaGithub} label="GitHub" />
          <ContactLink href={siteConfig.cvUrl} icon={Download} label="Download CV" />
        </motion.div>
      </div>
    </section>
  );
}
