import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { TechIcon } from "./ui/TechIcon";
import { skillGroups } from "../data/skills";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="07"
          slug="skills"
          title="Skills"
          subtitle="Technologies I use to design, build and ship full stack products."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: gi * 0.05 }}
              className="glass rounded-2xl p-6"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan)]">
                {group.label}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-bg-soft)] px-2.5 py-1.5 text-xs text-[var(--color-ink-dim)] transition-all hover:-translate-y-0.5 hover:border-[var(--color-cyan)]/40 hover:text-[var(--color-ink)]"
                  >
                    <TechIcon
                      icon={skill.icon}
                      name={skill.name}
                      className="h-3.5 w-3.5 text-[0.85rem]"
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
