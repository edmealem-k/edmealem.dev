import { generateCoverImage, SVGS, CoverConfig } from "./generate-blog-cover";

const covers: CoverConfig[] = [
  {
    slug: "drizzle-orm-postgres",
    category: "PostgreSQL & Database Engineering",
    title: "Drizzle ORM with PostgreSQL",
    subtitle: "A practical guide to schemas, relations, typed queries, and migrations in modern TypeScript.",
    tags: ["Drizzle ORM", "PostgreSQL", "TypeScript"],
    accentColor: "#10b981", // Emerald
    techIcons: [
      { name: "Drizzle ORM", color: "#C5F74F", svg: SVGS.drizzle },
      { name: "PostgreSQL", color: "#336791", svg: SVGS.postgresql },
      { name: "TypeScript", color: "#3178C6", svg: SVGS.typescript },
    ],
  },
  {
    slug: "background-jobs-placeholder",
    category: "Node.js & Distributed Systems",
    title: "Reliable Background Jobs",
    subtitle: "Retries, dead-letter queues, durable state, and idempotent processing in Node.js.",
    tags: ["Node.js", "BullMQ", "Redis", "Queues"],
    accentColor: "#f43f5e", // Rose/Red for Redis & BullMQ
    techIcons: [
      { name: "Node.js", color: "#5FA04E", svg: SVGS.nodejs },
      { name: "BullMQ", color: "#F43F5E", svg: SVGS.bullmq },
      { name: "Redis", color: "#DC382D", svg: SVGS.redis },
    ],
  },
  {
    slug: "tenant-isolation-placeholder",
    category: "SaaS Architecture & Security",
    title: "Tenant Isolation in SaaS",
    subtitle: "Cryptographic boundaries, context propagation, and multi-tenant security in TypeScript backends.",
    tags: ["SaaS", "TypeScript", "Security", "Architecture"],
    accentColor: "#3b82f6", // Blue / Shield
    techIcons: [
      { name: "Tenant Security", color: "#10B981", svg: SVGS.shield },
      { name: "TypeScript", color: "#3178C6", svg: SVGS.typescript },
      { name: "PostgreSQL", color: "#336791", svg: SVGS.postgresql },
    ],
  },
  {
    slug: "transactional-emails-react-email-nodejs",
    category: "Email Engineering & TypeScript",
    title: "Transactional Emails with React Email",
    subtitle: "Type-safe templates, Zod contracts, BullMQ workers, and multi-transport delivery in Node.js.",
    tags: ["React Email", "Node.js", "TypeScript", "BullMQ"],
    accentColor: "#6366f1", // Indigo
    techIcons: [
      {
        name: "React Email",
        color: "#61DAFB",
        svg: `<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#61DAFB" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
      },
      { name: "Node.js", color: "#5FA04E", svg: SVGS.nodejs },
      { name: "TypeScript", color: "#3178C6", svg: SVGS.typescript },
    ],
  },
  {
    slug: "multi-channel-notifications-nodejs",
    category: "Real-Time & Event-Driven Systems",
    title: "Multi-Channel Notifications in Node.js",
    subtitle: "In-app persistence, user preferences, BullMQ fan-out, and Redis Pub/Sub + Socket.io delivery.",
    tags: ["Node.js", "Socket.io", "Redis", "PostgreSQL"],
    accentColor: "#10b981", // Emerald
    techIcons: [
      {
        name: "Socket.io",
        color: "#34D399",
        svg: `<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#34D399" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
      },
      { name: "Redis", color: "#DC382D", svg: SVGS.redis },
      { name: "PostgreSQL", color: "#336791", svg: SVGS.postgresql },
    ],
  },
];

async function main() {
  for (const config of covers) {
    console.log(`Generating cover for: ${config.title}...`);
    await generateCoverImage(config);
  }
  console.log("All blog covers generated successfully!");
}

main().catch(console.error);
