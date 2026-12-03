export interface UsageItem {
  name: string;
  url?: string;
  description?: string;
}

export interface UsageCategory {
  title: string;
  items: UsageItem[];
}

export const usageData: UsageCategory[] = [
  {
    title: "Technologies",
    items: [
      { name: "TypeScript", url: "https://www.typescriptlang.org" },
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "Go (Golang)", url: "https://go.dev" },
      { name: "Node.js", url: "https://nodejs.org" },
      { name: "Bun", url: "https://bun.sh" },
      { name: "NestJS", url: "https://nestjs.com" },
      { name: "Express.js", url: "https://expressjs.com" },
      { name: "Hono", url: "https://hono.dev" },
      { name: "Next.js", url: "https://nextjs.org" },
      { name: "React", url: "https://react.dev" },
      { name: "PostgreSQL (RLS)", url: "https://www.postgresql.org" },
      { name: "MySQL", url: "https://www.mysql.com" },
      { name: "MongoDB", url: "https://www.mongodb.com" },
      { name: "Redis", url: "https://redis.io" },
      { name: "Apache Kafka", url: "https://kafka.apache.org" },
      { name: "BullMQ", url: "https://bullmq.io" },
      { name: "Drizzle ORM", url: "https://orm.drizzle.team" },
      { name: "Prisma", url: "https://www.prisma.io" },
      { name: "Socket.io", url: "https://socket.io" },
      { name: "TanStack Query", url: "https://tanstack.com" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com" },
      { name: "shadcn/ui", url: "https://ui.shadcn.com" },
      { name: "Stripe", url: "https://stripe.com" },
    ],
  },
  {
    title: "Observability & Testing",
    items: [
      { name: "OpenTelemetry", url: "https://opentelemetry.io" },
      { name: "Prometheus", url: "https://prometheus.io" },
      { name: "Grafana & Tempo", url: "https://grafana.com" },
      { name: "Vitest", url: "https://vitest.dev" },
      { name: "Playwright", url: "https://playwright.dev" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", url: "https://git-scm.com" },
      { name: "GitHub", url: "https://github.com" },
      { name: "VS Code", url: "https://code.visualstudio.com" },
      { name: "Docker", url: "https://www.docker.com" },
      { name: "Fumadocs", url: "https://fumadocs.dev" },
      { name: "Postman", url: "https://www.postman.com" },
      { name: "Linux", url: "https://www.kernel.org" },
    ],
  },
  {
    title: "Platforms",
    items: [
      { name: "AWS", url: "https://aws.amazon.com" },
      { name: "Vercel", url: "https://vercel.com" },
      { name: "GitHub Actions", url: "https://github.com/features/actions" },
    ],
  },
];
