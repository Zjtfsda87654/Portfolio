import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { TiltCard } from "./TiltCard";
import { StatusBadge } from "./StatusBadge";
import type { Project } from "../../data/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <TiltCard className="group glass relative h-full rounded-3xl p-7 [transform-style:preserve-3d]">
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[var(--color-cyan)]/0 to-[var(--color-violet)]/0 opacity-0 transition-opacity duration-500 group-hover:from-[var(--color-cyan)]/[0.06] group-hover:to-[var(--color-violet)]/[0.06] group-hover:opacity-100" />

        <div className="relative flex flex-wrap items-center gap-2">
          {project.statusLabels.map((label) => (
            <StatusBadge key={label} label={label} />
          ))}
        </div>

        <h3 className="relative mt-5 font-[var(--font-display)] text-xl font-semibold text-[var(--color-ink)]">
          {project.title}
        </h3>

        <div className="relative mt-2 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-ink-faint)]">
          {project.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} /> {project.location}
            </span>
          )}
          {project.category && <span>{project.category}</span>}
          <span>{project.role}</span>
        </div>

        <p className="relative mt-4 text-sm leading-relaxed text-[var(--color-ink-dim)]">
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <ul className="relative mt-4 space-y-1.5">
            {project.highlights.slice(0, 4).map((h) => (
              <li
                key={h}
                className="flex gap-2 text-[13px] text-[var(--color-ink-dim)]"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-cyan)]" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.technologies.length > 0 && (
          <div className="relative mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[var(--color-line)] bg-[var(--color-bg-soft)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink-dim)] transition-colors group-hover:border-[var(--color-cyan)]/30"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="relative mt-6 flex items-center gap-4 border-t border-[var(--color-line-soft)] pt-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-cyan)] opacity-0 transition-opacity group-hover:opacity-100"
            >
              View Project <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="font-mono text-xs text-[var(--color-ink-faint)]">
              Project link coming soon
            </span>
          )}
          {project.caseStudyUrl && (
            <a
              href={project.caseStudyUrl}
              className="text-sm font-medium text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-violet)]"
            >
              Case Study
            </a>
          )}
        </div>
      </TiltCard>
    </motion.div>
  );
}
