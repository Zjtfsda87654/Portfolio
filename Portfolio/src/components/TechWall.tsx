import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { TechIcon } from "./ui/TechIcon";
import { techUniverseNodes } from "../data/skills";

const SIZE = 560;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 46;

export function TechWall() {
  const [active, setActive] = useState<string | null>(null);
  const count = techUniverseNodes.length;

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          index="08"
          slug="technology_universe"
          title="Technology Universe"
          subtitle="Every node I build with, orbiting one practice: full stack engineering with AI woven in."
          align="center"
        />

        <div className="mt-14 flex justify-center">
          <div
            className="relative mx-auto aspect-square w-full"
            style={{ maxWidth: SIZE }}
          >
            <svg
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {techUniverseNodes.map((node, i) => {
                const angle = (i / count) * Math.PI * 2;
                const x = CENTER + RADIUS * Math.cos(angle);
                const y = CENTER + RADIUS * Math.sin(angle);
                const isActive = active === node.name;
                return (
                  <line
                    key={node.name}
                    x1={CENTER}
                    y1={CENTER}
                    x2={x}
                    y2={y}
                    stroke={
                      isActive
                        ? "rgba(143,124,246,0.7)"
                        : "rgba(69,224,224,0.14)"
                    }
                    strokeWidth={isActive ? 1.4 : 1}
                  />
                );
              })}
            </svg>

            {/* center hub */}
            <div
              className="glass absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center"
              style={{
                left: "50%",
                top: "50%",
                width: "clamp(88px, 22%, 128px)",
                height: "clamp(88px, 22%, 128px)",
              }}
            >
              <span className="font-[var(--font-display)] text-sm font-semibold leading-tight text-[var(--color-ink)]">
                FULL STACK
              </span>
              <span className="text-gradient font-[var(--font-display)] text-sm font-semibold leading-tight">
                + AI
              </span>
            </div>

            {techUniverseNodes.map((node, i) => {
              const angle = (i / count) * Math.PI * 2;
              const xPct = 50 + (RADIUS / SIZE) * 100 * Math.cos(angle);
              const yPct = 50 + (RADIUS / SIZE) * 100 * Math.sin(angle);
              const isActive = active === node.name;

              return (
                <motion.button
                  key={node.name}
                  type="button"
                  onMouseEnter={() => setActive(node.name)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(node.name)}
                  onBlur={() => setActive(null)}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3.4 + (i % 5) * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                  }}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                  style={{ left: `${xPct}%`, top: `${yPct}%` }}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border text-base transition-all ${
                      isActive
                        ? "scale-125 border-[var(--color-violet)] bg-[var(--color-surface-2)] text-[var(--color-violet)] shadow-[0_0_24px_-4px_rgba(143,124,246,0.6)]"
                        : "border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-dim)]"
                    }`}
                  >
                    <TechIcon icon={node.icon} name={node.name} className="text-[1.1rem]" />
                  </span>
                  {isActive && (
                    <span className="absolute top-11 whitespace-nowrap rounded-md border border-[var(--color-line)] bg-[var(--color-bg-soft)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink)]">
                      {node.name}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
