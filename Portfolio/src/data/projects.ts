export type ProjectStatus =
  | "completed"
  | "frontend-progress"
  | "backend-progress"
  | "frontend-almost"
  | "in-progress";

export type Project = {
  id: string;
  title: string;
  kind: "client" | "company";
  location?: string;
  role: string;
  category?: string;
  description: string;
  technologies: string[];
  highlights: string[];
  statusLabels: string[];
  liveUrl?: string; // leave undefined — "Project link coming soon" renders instead
  caseStudyUrl?: string;
};

export const clientProjects: Project[] = [
  {
    id: "m4-movers",
    title: "M4 Movers",
    kind: "client",
    location: "UAE",
    role: "Full Stack Developer",
    description:
      "Responsive full-stack Import & Export web application developed for a UAE-based client.",
    technologies: ["React.js", "Vite", "Node.js", "REST APIs", "NeonDB", "Vercel"],
    highlights: [
      "Responsive frontend built for a business-focused audience",
      "REST API integration connecting frontend and backend",
      "NeonDB integration for persistent data storage",
      "Production deployment on Vercel",
    ],
    statusLabels: ["Client Project", "Completed"],
  },
  {
    id: "sp-sand-gravel",
    title: "SP Sand and Gravel Supplier",
    kind: "client",
    location: "UAE",
    role: "Full Stack Developer",
    description: "A professional business website built for a UAE-based sand and gravel supplier.",
    technologies: [],
    highlights: [
      "Business-focused website with a modern frontend",
      "Fully responsive across devices",
      "SEO-friendly architecture",
      "Production deployment and client handoff",
    ],
    statusLabels: ["Client Project", "Completed"],
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    kind: "client",
    location: "Pakistan",
    role: "Full Stack Developer",
    description: "Scalable e-commerce platform developed for a Pakistani client.",
    technologies: ["Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Stripe"],
    highlights: [
      "Product management, categories, cart and orders",
      "Customer accounts with authentication & authorization",
      "Protected APIs for admin-only operations",
      "Admin dashboard for store management",
      "Stripe payments with subscription-based plans",
    ],
    statusLabels: ["Client Project", "Completed"],
  },
];

export const companyProjects: Project[] = [
  {
    id: "ai-job-seeker",
    title: "AI Job Seeker",
    kind: "company",
    category: "AI + Automation",
    role: "Frontend Developer / Full Stack Contributor",
    description:
      "AI-powered job seeking and automation platform designed to streamline job discovery and application workflows.",
    technologies: ["Next.js", "React.js", "TypeScript", "REST APIs"],
    highlights: [
      "AI-powered workflows for job discovery",
      "Automation across the application pipeline",
      "Modern, responsive frontend interface",
      "API integration with production-focused architecture",
    ],
    statusLabels: ["Frontend — Worked On", "Backend — In Progress"],
  },
  {
    id: "ai-travelos",
    title: "AI TravelOS",
    kind: "company",
    category: "AI + Travel Automation",
    role: "Backend Developer / Full Stack Contributor",
    description:
      "AI-powered travel platform designed around intelligent agents and automated travel planning workflows.",
    technologies: ["NestJS", "Node.js", "REST APIs"],
    highlights: [
      "Scalable backend architecture and services",
      "AI agents for travel planning",
      "Travel API integrations",
      "End-to-end automation workflows",
    ],
    statusLabels: ["Backend — Complete", "Frontend — In Progress"],
  },
  {
    id: "ai-chatbot",
    title: "AI ChatBot",
    kind: "company",
    category: "AI Application",
    role: "Full Stack Developer",
    description:
      "AI-powered chatbot application providing intelligent real-time conversations with a modern interactive interface.",
    technologies: ["React.js", "Node.js", "AI APIs"],
    highlights: [
      "React.js frontend with a real-time conversational UI",
      "Node.js backend for message and conversation handling",
      "Loading states and graceful error handling",
      "Production deployment",
    ],
    statusLabels: ["Completed"],
  },
  {
    id: "ai-softwarefactory",
    title: "AI SoftwareFactory",
    kind: "company",
    category: "AI Development Platform",
    role: "Full Stack Developer",
    description:
      "AI-powered software development platform designed to assist with application generation and development workflows.",
    technologies: ["Next.js", "Node.js"],
    highlights: [
      "AI-powered development workflows",
      "Agent-based task orchestration",
      "Modern frontend for the builder interface",
      "Backend architecture currently in progress",
    ],
    statusLabels: ["Frontend — Almost Complete", "Backend — In Progress"],
  },
];

export const allProjects: Project[] = [...clientProjects, ...companyProjects];

// Strongest work, surfaced in the Featured section
export const featuredProjectIds = [
  "ai-chatbot",
  "ai-travelos",
  "ai-softwarefactory",
  "m4-movers",
  "ecommerce-platform",
];

export const featuredProjects: Project[] = featuredProjectIds
  .map((id) => allProjects.find((p) => p.id === id))
  .filter(Boolean) as Project[];
