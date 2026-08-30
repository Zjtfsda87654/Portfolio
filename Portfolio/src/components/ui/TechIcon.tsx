import * as Si from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  React: Si.SiReact,
  Nextdotjs: Si.SiNextdotjs,
  Typescript: Si.SiTypescript,
  Javascript: Si.SiJavascript,
  Nodedotjs: Si.SiNodedotjs,
  Nestjs: Si.SiNestjs,
  Postgresql: Si.SiPostgresql,
  Mongodb: Si.SiMongodb,
  Firebase: Si.SiFirebase,
  Supabase: Si.SiSupabase,
  Tailwindcss: Si.SiTailwindcss,
  Express: Si.SiExpress,
  Fastify: Si.SiFastify,
  Git: Si.SiGit,
  Github: Si.SiGithub,
  Docker: Si.SiDocker,
  Stripe: Si.SiStripe,
  Vercel: Si.SiVercel,
  Render: Si.SiRender,
  N8N: Si.SiN8N,
  Figma: Si.SiFigma,
  Postman: Si.SiPostman,
  Vite: Si.SiVite,
  Reactquery: Si.SiReactquery,
  Neon: Si.SiNeon,
  Claude: Si.SiClaude,
  Html5: Si.SiHtml5,
  Css: Si.SiCss,
  Mysql: Si.SiMysql,
  Railway: Si.SiRailway,
  Namecheap: Si.SiNamecheap,
};

/**
 * Renders the official brand icon for a technology when available.
 * Falls back to a monospace initials badge for tools without an
 * official icon in the icon set (e.g. OpenAI, ChatGPT, Lovable, Bolt, v0) —
 * never a fake/hand-drawn logo.
 */
export function TechIcon({
  icon,
  name,
  className = "",
}: {
  icon: string;
  name: string;
  className?: string;
}) {
  const Icon = icon ? iconMap[icon] : undefined;

  if (Icon) {
    return <Icon className={className} aria-hidden="true" />;
  }

  const initials = name
    .replace(/\.(js|io)$/i, "")
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={`font-mono font-semibold flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
