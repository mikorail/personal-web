import { Role } from "@/types";

export const roles: Role[] = [
  {
    id: "fullstack",
    title: "Fullstack Developer",
    tagline: "End-to-end product builder",
    description:
      "From pixel-perfect UIs to robust APIs and everything in between. I build complete solutions that ship fast and scale well.",
    skills: [
      { name: "TypeScript", icon: "TS", category: "language" },
      { name: "Node.js", icon: "JS", category: "language" },
      { name: "Go", icon: "Go", category: "language" },
      { name: "PostgreSQL", icon: "PG", category: "database" },
      { name: "MongoDB", icon: "MG", category: "database" },
      { name: "Redis", icon: "RD", category: "messaging" },
    ],
    gradient: "from-violet-500 to-fuchsia-500",
    emoji: "🚀",
  },
  {
    id: "backend",
    title: "Backend Engineer",
    tagline: "Systems that scale",
    description:
      "High-performance APIs, distributed systems, and bulletproof data pipelines. I architect backends that handle millions of requests.",
    skills: [
      { name: "Go", icon: "Go", category: "language" },
      { name: "Node.js", icon: "JS", category: "language" },
      { name: "PostgreSQL", icon: "PG", category: "database" },
      { name: "Oracle", icon: "OR", category: "database" },
      { name: "RabbitMQ", icon: "RQ", category: "messaging" },
      { name: "Kafka", icon: "KF", category: "messaging" },
    ],
    gradient: "from-cyan-500 to-blue-500",
    emoji: "⚡",
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    tagline: "Clean code, real impact",
    description:
      "Well-architected software with clean abstractions, solid testing, and maintainable code. I care about craft and quality.",
    skills: [
      { name: "TypeScript", icon: "TS", category: "language" },
      { name: "Go", icon: "Go", category: "language" },
      { name: "MySQL", icon: "MY", category: "database" },
      { name: "PostgreSQL", icon: "PG", category: "database" },
      { name: "Redis", icon: "RD", category: "messaging" },
      { name: "Kafka", icon: "KF", category: "messaging" },
    ],
    gradient: "from-emerald-500 to-teal-500",
    emoji: "🛠️",
  },
  {
    id: "data-engineer",
    title: "Data Platform Engineer",
    tagline: "Data pipelines at scale",
    description:
      "Building reliable data infrastructure with event-driven architectures, streaming pipelines, and robust storage layers.",
    skills: [
      { name: "Go", icon: "Go", category: "language" },
      { name: "PostgreSQL", icon: "PG", category: "database" },
      { name: "MongoDB", icon: "MG", category: "database" },
      { name: "Kafka", icon: "KF", category: "messaging" },
      { name: "RabbitMQ", icon: "RQ", category: "messaging" },
      { name: "Redis", icon: "RD", category: "messaging" },
    ],
    gradient: "from-orange-500 to-red-500",
    emoji: "📊",
  },
];

export const profileInfo = {
  name: "Pratita Sujatmika",
  title: "Software Engineer",
  location: "Indonesia",
  email: "pratita.sujatmika@gmail.com",
  bio: "Passionate software engineer who loves building scalable systems and clean, maintainable code. Swipe right on a role to get in touch!",
  social: {
    github: "https://github.com/mikorail",
    linkedin: "https://linkedin.com/in/pratitasujatmika",
    medium: "https://medium.com/@mekarmerak",
  },
};
