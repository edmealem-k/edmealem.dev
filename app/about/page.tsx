import Image from "next/image";
import { Metadata } from "next";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import Heroes from "../components/pages/Heroes";
import Usage from "../components/pages/Usage";
import { Slide } from "../animation/Slide";
import RefLink from "../components/shared/RefLink";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About | ${siteConfig.name}`,
  metadataBase: new URL(`${siteConfig.siteUrl}/about`),
  description:
    "Learn about Edmealem Kassahun, a backend-focused full-stack engineer specializing in TypeScript, Go, NestJS, Next.js, PostgreSQL (RLS), Apache Kafka, and multi-tenant SaaS architectures.",
  openGraph: {
    title: `About | ${siteConfig.name}`,
    url: `${siteConfig.siteUrl}/about`,
    description:
      "Learn about Edmealem Kassahun, a backend-focused full-stack engineer specializing in TypeScript, Go, NestJS, Next.js, PostgreSQL (RLS), Apache Kafka, and multi-tenant SaaS architectures.",
    images: "/edmealem_kassahun.jpg",
  },
};

export default function About() {
  const profileImage = "/edmealem_kassahun.jpg";

  return (
    <main className="relative lg:max-w-7xl mx-auto max-w-3xl md:px-16 px-6">
      <div>
        <section className="relative grid lg:grid-cols-custom grid-cols-1 gap-x-6 justify-items-center">
          <div className="order-2 lg:order-none">
            <Slide>
              <h1 className="font-incognito font-semibold tracking-tight sm:text-5xl text-3xl lg:leading-tight basis-1/2 mb-8">
                I&apos;m {siteConfig.name}. I build web applications and enjoy the engineering behind them.
              </h1>

              <div className="dark:text-zinc-400 text-zinc-600 leading-relaxed space-y-4">
                <p>
                  I&apos;m a backend-focused full-stack software engineer specializing in the modern TypeScript ecosystem (NestJS, Node.js, Next.js, Hono) and Go (Golang). I build production web applications, high-throughput APIs, event-driven workers, and multi-tenant SaaS systems backed by PostgreSQL and Redis.
                </p>
                <p>
                  I earned a B.Sc. in Software Engineering from Bahir Dar University (2021–2025) with a 3.86/4.00 GPA (Great Distinction). Since then, I&apos;ve continued designing practical systems, exploring database internals and distributed architecture, and sharpening my engineering craft across production teams.
                </p>
                <p>
                  In my professional work at Nexudy, I engineer full-stack features across frontend workflows and backend services for an AI-powered capital deployment and staged-funding platform. The product helps lenders, investors, and businesses manage draw and tranche approvals, DocuSign agreements, payment evidence, and sealed audit records—requiring close attention to TypeScript, Next.js, Node.js, NestJS, PostgreSQL data models, authorization boundaries, and external integrations.
                </p>
                <p>
                  Outside my day-to-day work, I build in-depth engineering projects to explore system reliability end to end. My flagship project is <code className="font-incognito py-[0.15rem] px-1 rounded-sm font-medium dark:bg-primary-bg bg-secondary-bg dark:text-zinc-200 text-pink-500">nest-saas-platform</code>, a spec-driven multi-tenant SaaS monorepo featuring NestJS 12, Next.js 16, PostgreSQL 16 Row-Level Security, an Apache Kafka (KRaft) transactional outbox worker, Stripe billing with Redis quotas, live SSE cryptographic audit logs, and OpenTelemetry observability. I also build <code className="font-incognito py-[0.15rem] px-1 rounded-sm font-medium dark:bg-primary-bg bg-secondary-bg dark:text-zinc-200 text-pink-500">hono-commerce</code> (multi-tenant e-commerce with Hono RPC &amp; BullMQ), <code className="font-incognito py-[0.15rem] px-1 rounded-sm font-medium dark:bg-primary-bg bg-secondary-bg dark:text-zinc-200 text-pink-500">DevVault</code> (developer knowledge workspace), and <code className="font-incognito py-[0.15rem] px-1 rounded-sm font-medium dark:bg-primary-bg bg-secondary-bg dark:text-zinc-200 text-pink-500">build-redis-go</code> (an in-memory Redis server in Go over raw TCP).
                </p>
                <p>
                  I&apos;m especially interested in multi-tenant isolation, distributed event pipelines, observability (OpenTelemetry, Prometheus, Grafana), and the tradeoffs involved in building dependable software. I regularly document what I learn—from Drizzle ORM migrations to tenant boundaries—in long-form articles on my blog.
                </p>
                <p>
                  I&apos;m open to collaborating on projects involving full-stack SaaS architecture, TypeScript/NestJS/Node.js or Go APIs, event-driven backends, and third-party integrations.
                </p>
              </div>
            </Slide>
          </div>

          <aside className="flex flex-col lg:justify-self-center justify-self-start gap-y-8 lg:order-1 order-none mb-12">
            <Slide delay={0.1}>
              <div className="sticky top-10">
                <div className="relative w-[350px] sm:w-[400px] h-[350px] sm:h-[400px] mb-4">
                  <Image
                    className="rounded-2xl object-cover dark:bg-zinc-800 bg-zinc-200"
                    src={profileImage}
                    fill
                    sizes="(max-width: 640px) 350px, 400px"
                    quality={100}
                    alt={siteConfig.name}
                    priority
                  />
                </div>

                <div className="flex flex-col text-center gap-y-4">
                  <div className="flex items-center gap-x-3">
                    {siteConfig.resumeUrl ? (
                      <RefLink
                        href={siteConfig.resumeUrl}
                        className="flex items-center justify-center text-center gap-x-2 basis-[90%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-2 text-lg font-incognito font-semibold"
                      >
                        View Résumé <BiLinkExternal className="text-base" />
                      </RefLink>
                    ) : (
                      <span className="flex items-center justify-center text-center gap-x-2 basis-[90%] dark:bg-primary-bg bg-zinc-100 border border-transparent opacity-75 cursor-not-allowed rounded-md py-2 text-lg font-incognito font-semibold">
                        Résumé on Request <BiLinkExternal className="text-base" />
                      </span>
                    )}

                    {siteConfig.resumeUrl ? (
                      <a
                        href={siteConfig.resumeUrl}
                        download={`${siteConfig.name}-Resume.pdf`}
                        className="flex items-center justify-center text-center dark:text-primary-color text-secondary-color hover:underline basis-[10%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-3 text-lg"
                        title="Download Resume"
                      >
                        <BiSolidDownload
                          className="text-lg"
                          aria-label="Download Resume"
                        />
                      </a>
                    ) : (
                      <span
                        className="flex items-center justify-center text-center dark:text-zinc-500 text-zinc-400 basis-[10%] dark:bg-primary-bg bg-zinc-100 border border-transparent rounded-md py-3 text-lg cursor-not-allowed"
                        title="Resume available on request"
                      >
                        <BiSolidDownload
                          className="text-lg"
                          aria-label="Download Resume"
                        />
                      </span>
                    )}
                  </div>

                  {siteConfig.email ? (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-x-2 hover:text-primary-color justify-center"
                    >
                      <BiEnvelope className="text-lg" />
                      {siteConfig.email}
                    </a>
                  ) : (
                    <span className="flex items-center gap-x-2 dark:text-zinc-400 text-zinc-500 text-sm justify-center">
                      <BiEnvelope className="text-lg" />
                      Contact via LinkedIn or GitHub
                    </span>
                  )}
                </div>
              </div>
            </Slide>
          </aside>
        </section>

        <Slide delay={0.14}>
          <Usage />
        </Slide>

        <Heroes />
      </div>
    </main>
  );
}
