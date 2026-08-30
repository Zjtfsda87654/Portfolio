import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";

const steps = [
  { n: "01", label: "Understand", desc: "Clarify goals, users and constraints." },
  { n: "02", label: "Plan", desc: "Break the work into a concrete architecture." },
  { n: "03", label: "Design", desc: "Shape the interface and data flow." },
  { n: "04", label: "Develop", desc: "Build the frontend and backend in parallel." },
  { n: "05", label: "Integrate", desc: "Connect APIs, databases and third-party services." },
  { n: "06", label: "Test", desc: "Verify correctness, edge cases and security." },
  { n: "07", label: "Deploy", desc: "Ship to production with a clean release." },
  { n: "08", label: "Maintain", desc: "Monitor, fix and iterate over time." },
];

export function Process() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="10"
          slug="approach"
          title="Development Approach"
          subtitle="The same sequence, every project — so nothing gets skipped."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-line)] to-transparent lg:block" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="relative"
              >
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] bg-[var(--color-bg)] font-mono text-xs text-[var(--color-cyan)]">
                  {step.n}
                </span>
                <p className="mt-4 font-[var(--font-display)] font-semibold text-[var(--color-ink)]">
                  {step.label}
                </p>
                <p className="mt-1.5 text-sm text-[var(--color-ink-dim)]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
