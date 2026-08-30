import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading index="11" slug="education" title="Education" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="glass mt-10 flex flex-col items-start gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-cyan)]/20 to-[var(--color-violet)]/20">
            <GraduationCap size={26} className="text-[var(--color-cyan)]" />
          </div>
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold text-[var(--color-ink)]">
              Bachelor's in Computer Science
            </p>
            <p className="mt-1 text-[var(--color-ink-dim)]">Air University, Multan</p>
            <p className="mt-1 font-mono text-xs text-[var(--color-ink-faint)]">
              2021 — 2025
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
