import { motion } from "framer-motion";
import {
  Layers,
  Bot,
  Server,
  Network,
  Database,
  Rocket,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { TiltCard } from "./ui/TiltCard";

const cards = [
  {
    icon: Layers,
    title: "Full Stack Development",
    desc: "End-to-end ownership across Next.js, React.js and Node.js codebases.",
  },
  {
    icon: Bot,
    title: "AI & Automation",
    desc: "AI-powered features and automation workflows built into real products.",
  },
  {
    icon: Server,
    title: "Backend Engineering",
    desc: "REST APIs with Node.js, NestJS, Fastify and Express.js.",
  },
  {
    icon: Network,
    title: "API Development",
    desc: "Secure, well-documented APIs with auth and access control.",
  },
  {
    icon: Database,
    title: "Database Architecture",
    desc: "PostgreSQL, MongoDB, MySQL, Firebase, NeonDB and Supabase.",
  },
  {
    icon: Rocket,
    title: "Production Deployment",
    desc: "Shipping and maintaining apps on Vercel, Render and Railway.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading index="02" slug="about" title="About Me" />

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <TiltCard className="glass relative rounded-3xl p-8" strength={5}>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-cyan)]/20 to-[var(--color-violet)]/20 font-[var(--font-display)] text-xl font-semibold text-[var(--color-ink)]">
                  MZ
                </div>
                <div>
                  <p className="font-[var(--font-display)] text-lg font-semibold">
                    Muhammad Zohaib
                  </p>
                  <p className="font-mono text-xs text-[var(--color-ink-faint)]">
                    full_stack --focus=ai,automation
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--color-line-soft)] pt-6">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                    Focus
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--color-ink)]">
                    Full Stack + AI
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                    Based in
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--color-ink)]">
                    Multan, Pakistan
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                    Current role
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--color-ink)]">
                    Full Stack Developer
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-ink-faint)]">
                    Status
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm text-[var(--color-green)]">
                    <span>●</span> Available
                  </dd>
                </div>
              </dl>
            </TiltCard>
          </motion.div>

          {/* copy + cards */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="text-lg leading-relaxed text-[var(--color-ink-dim)]"
            >
              I'm a Full Stack Developer specializing in Next.js, React.js,
              TypeScript, NestJS, Node.js, modern databases, and AI-powered
              solutions. I build scalable, secure, and production-ready web
              applications with strong frontend and backend architecture.
            </motion.p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="glass rounded-2xl p-5 transition-colors hover:border-[var(--color-cyan)]/40"
                >
                  <card.icon
                    size={20}
                    className="text-[var(--color-cyan)]"
                    strokeWidth={1.75}
                  />
                  <p className="mt-3 font-medium text-[var(--color-ink)]">
                    {card.title}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-dim)]">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
