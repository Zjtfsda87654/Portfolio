export type Skill = {
  name: string;
  icon: string; // key into TechIcon map, or "" for fallback badge
};

export type SkillGroup = {
  id: string;
  label: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML5", icon: "Html5" },
      { name: "CSS", icon: "Css" },
      { name: "JavaScript", icon: "Javascript" },
      { name: "TypeScript", icon: "Typescript" },
      { name: "React.js", icon: "React" },
      { name: "Next.js", icon: "Nextdotjs" },
      { name: "Tailwind CSS", icon: "Tailwindcss" },
      { name: "TanStack Query", icon: "Reactquery" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", icon: "Nodedotjs" },
      { name: "Express.js", icon: "Express" },
      { name: "NestJS", icon: "Nestjs" },
      { name: "Fastify", icon: "Fastify" },
      { name: "REST APIs", icon: "" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "Postgresql" },
      { name: "MySQL", icon: "Mysql" },
      { name: "MongoDB", icon: "Mongodb" },
      { name: "Firebase", icon: "Firebase" },
      { name: "NeonDB", icon: "Neon" },
      { name: "Supabase", icon: "Supabase" },
    ],
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    skills: [
      { name: "OpenAI API", icon: "" },
      { name: "Prompt Engineering", icon: "" },
      { name: "AI Chatbots", icon: "" },
      { name: "n8n Automation", icon: "N8N" },
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    skills: [
      { name: "Stripe", icon: "Stripe" },
      { name: "Email Verification", icon: "" },
      { name: "REST API Integration", icon: "" },
      { name: "OpenAI API", icon: "" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", icon: "Git" },
      { name: "GitHub", icon: "Github" },
      { name: "Postman", icon: "Postman" },
      { name: "Docker", icon: "Docker" },
      { name: "Vercel", icon: "Vercel" },
      { name: "Render", icon: "Render" },
      { name: "Railway", icon: "Railway" },
      { name: "Namecheap", icon: "Namecheap" },
      { name: "Figma", icon: "Figma" },
      { name: "VS Code", icon: "" },
    ],
  },
  {
    id: "ai-dev-tools",
    label: "AI Development Tools",
    skills: [
      { name: "ChatGPT", icon: "" },
      { name: "Claude", icon: "Claude" },
      { name: "Lovable", icon: "" },
      { name: "Bolt", icon: "" },
      { name: "v0", icon: "" },
    ],
  },
];

// Nodes shown in the interactive Technology Universe graph
export const techUniverseNodes: Skill[] = [
  { name: "React", icon: "React" },
  { name: "Next.js", icon: "Nextdotjs" },
  { name: "TypeScript", icon: "Typescript" },
  { name: "JavaScript", icon: "Javascript" },
  { name: "Tailwind", icon: "Tailwindcss" },
  { name: "TanStack Query", icon: "Reactquery" },
  { name: "Node.js", icon: "Nodedotjs" },
  { name: "NestJS", icon: "Nestjs" },
  { name: "Express", icon: "Express" },
  { name: "Fastify", icon: "Fastify" },
  { name: "PostgreSQL", icon: "Postgresql" },
  { name: "MongoDB", icon: "Mongodb" },
  { name: "NeonDB", icon: "Neon" },
  { name: "Firebase", icon: "Firebase" },
  { name: "Supabase", icon: "Supabase" },
  { name: "OpenAI", icon: "" },
  { name: "n8n", icon: "N8N" },
  { name: "Stripe", icon: "Stripe" },
  { name: "Docker", icon: "Docker" },
  { name: "Git", icon: "Git" },
  { name: "GitHub", icon: "Github" },
  { name: "Vercel", icon: "Vercel" },
  { name: "Render", icon: "Render" },
];

// Hero floating badges (subset — most recognizable stack)
export const heroBadges: Skill[] = [
  { name: "React.js", icon: "React" },
  { name: "Next.js", icon: "Nextdotjs" },
  { name: "TypeScript", icon: "Typescript" },
  { name: "Node.js", icon: "Nodedotjs" },
  { name: "NestJS", icon: "Nestjs" },
  { name: "PostgreSQL", icon: "Postgresql" },
  { name: "MongoDB", icon: "Mongodb" },
  { name: "OpenAI", icon: "" },
  { name: "n8n", icon: "N8N" },
  { name: "Tailwind CSS", icon: "Tailwindcss" },
  { name: "Docker", icon: "Docker" },
  { name: "Git", icon: "Git" },
];
