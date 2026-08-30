import { motion } from "framer-motion";
import { Layers, Bot, Zap, Network, Database, Plug } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

const services = [
  {
    icon: Layers,
    title: "Full Stack Web Development",
    desc: "Scalable frontend + backend web applications.",
  },
  {
    icon: Bot,
    title: "AI Application Development",
    desc: "AI-powered applications and intelligent features.",
  },
  {
    icon: Zap,
    title: "AI Automation",
    desc: "Automation workflows using AI and tools such as n8n.",
  },
  {
    icon: Network,
    title: "REST API Development",
    desc: "Secure and scalable backend APIs.",
  },
  {
    icon: Database,
    title: "Database Development",
    desc: "PostgreSQL, MongoDB, MySQL, Firebase, NeonDB and Supabase.",
  },
  {
    icon: Plug,
    title: "Third-Party Integrations",
    desc: "Stripe, AI APIs, email services and other external APIs.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="09"
          slug="services"
          title="Services"
          subtitle="How I can help your team or product move forward."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-line-soft)] bg-[var(--color-surface)]/50 p-6 transition-colors hover:border-[var(--color-cyan)]/30"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[var(--color-cyan)]/0 blur-2xl transition-colors group-hover:bg-[var(--color-cyan)]/10" />
              <s.icon size={22} className="text-[var(--color-violet)]" strokeWidth={1.75} />
              <p className="mt-4 font-[var(--font-display)] font-semibold text-[var(--color-ink)]">
                {s.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-dim)]">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
