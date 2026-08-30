import { motion } from "framer-motion";

export function SectionHeading({
  index,
  slug,
  title,
  subtitle,
  align = "left",
}: {
  index: string; // e.g. "02"
  slug: string; // e.g. "about"
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={align === "center" ? "text-center" : ""}
    >
      <div
        className={`flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--color-cyan)] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="text-[var(--color-ink-faint)]">//</span>
        <span>
          {index}_{slug}
        </span>
      </div>
      <h2 className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight text-[var(--color-ink)]">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-[var(--color-ink-dim)] text-base sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
