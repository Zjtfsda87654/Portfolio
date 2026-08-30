export type Experience = {
  company: string;
  position: string;
  duration: string;
  current: boolean;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    company: "KK IT Solutions Pvt Ltd",
    position: "Full Stack Developer",
    duration: "July 2024 — Present",
    current: true,
    highlights: [
      "Developed scalable web applications using Next.js, React.js, JavaScript and Tailwind CSS",
      "Built REST APIs using Node.js, NestJS, Fastify and Express.js",
      "Worked with PostgreSQL, MySQL, MongoDB, Firebase and NeonDB",
      "Developed AI-powered features and automation workflows",
      "Integrated third-party APIs and payment services",
      "Implemented authentication, authorization and API security",
      "Worked with Git/GitHub in a team engineering workflow",
      "Managed deployment using Vercel and Render",
    ],
  },
  {
    company: "Ozobit",
    position: "Full Stack Developer",
    duration: "Remote",
    current: false,
    highlights: [
      "Built an AI-powered travel booking platform with Next.js + NestJS",
      "Designed and integrated AI agents for travel workflows",
      "Worked with travel APIs and backend architecture",
      "Built automation workflows across the booking pipeline",
    ],
  },
];
