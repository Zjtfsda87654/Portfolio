import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { NetworkCanvas } from "./ui/NetworkCanvas";
import { TechIcon } from "./ui/TechIcon";
import { heroBadges } from "../data/skills";
import { siteConfig } from "../config";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(69,224,224,0.16),transparent)]" />
      <div className="pointer-events-none absolute top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(143,124,246,0.14),transparent)]" />

      {/* network visualization */}
      <div className="absolute inset-0 opacity-70">
        <NetworkCanvas className="h-full w-full" />
      </div>

      <div className="container-page relative">
        {siteConfig.available && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)]/80 px-3.5 py-1.5 font-mono text-xs text-[var(--color-ink-dim)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-green)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-green)]" />
            </span>
            Available for opportunities
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mx-auto max-w-4xl text-center font-[var(--font-display)] text-[2.75rem] leading-[1.05] font-semibold tracking-tight text-[var(--color-ink)] sm:text-6xl md:text-7xl"
        >
          MUHAMMAD <span className="text-gradient">ZOHAIB</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-5 max-w-xl text-center font-mono text-sm tracking-wide text-[var(--color-cyan)] sm:text-base"
        >
          Full Stack Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mx-auto mt-5 max-w-2xl text-center text-lg font-medium text-[var(--color-ink)] sm:text-xl"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mx-auto mt-4 max-w-2xl text-center text-[var(--color-ink-dim)]"
        >
          Full Stack Developer specializing in Next.js, React.js, TypeScript,
          Node.js, NestJS, modern databases, AI integrations, APIs and
          automation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#featured-work"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 font-medium text-[var(--color-bg)] transition-transform hover:-translate-y-0.5"
          >
            View My Work
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          {siteConfig.cvUrl ? (
            <a
              href={siteConfig.cvUrl}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-6 py-3 font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]"
              download
            >
              <Download size={16} />
              Download CV
            </a>
          ) : (
            <span
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[var(--color-line-soft)] px-6 py-3 font-medium text-[var(--color-ink-faint)]"
              title="CV coming soon"
            >
              <Download size={16} />
              CV coming soon
            </span>
          )}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-6 py-3 font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-violet)] hover:text-[var(--color-violet)]"
          >
            <Mail size={16} />
            Let's Connect
          </a>
        </motion.div>

        {/* floating tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-20 flex max-w-3xl flex-wrap items-center justify-center gap-3"
        >
          {heroBadges.map((tech, i) => (
            <motion.div
              key={tech.name}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + (i % 4) * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
              className="glass flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-cyan)]"
            >
              <TechIcon icon={tech.icon} name={tech.name} className="h-4 w-4 text-[1rem]" />
              <span className="font-mono text-xs">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
