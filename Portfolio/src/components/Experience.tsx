import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { experiences } from "../data/experience";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="03"
          slug="experience"
          title="Experience"
          subtitle="Where I've built and shipped production software."
        />

        <div className="mt-16 space-y-10">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative grid gap-6 rounded-3xl border p-7 sm:p-9 md:grid-cols-[220px_1fr] ${
                exp.current
                  ? "glass border-[var(--color-cyan)]/30 shadow-[0_0_60px_-20px_rgba(69,224,224,0.35)]"
                  : "border-[var(--color-line-soft)] bg-[var(--color-surface)]/40"
              }`}
            >
              <div>
                <p className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-ink)]">
                  {exp.company}
                </p>
                <p className="mt-1 text-sm text-[var(--color-ink-dim)]">
                  {exp.position}
                </p>
                <p className="mt-3 font-mono text-xs text-[var(--color-ink-faint)]">
                  {exp.duration}
                </p>
                {exp.current && (
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-green)]/30 bg-[var(--color-green)]/10 px-2.5 py-1 font-mono text-[11px] text-[var(--color-green)]">
                    ● Current
                  </span>
                )}
              </div>

              <ul className="grid gap-2.5 sm:grid-cols-2">
                {exp.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-[var(--color-ink-dim)]"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--color-cyan)]"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
