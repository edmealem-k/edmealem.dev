# EDMEALEM KASSAHUN

**Software Engineer | Backend-Focused Full-Stack Developer**  
Bahir Dar, Ethiopia | +251 908 005 801 | [edmealemkassahun@gmail.com](mailto:edmealemkassahun@gmail.com)  
[linkedin.com/in/edmealem-k](https://linkedin.com/in/edmealem-k) | [github.com/edmealem-k](https://github.com/edmealem-k) | [edmealem-dev.vercel.app](https://edmealem-dev.vercel.app/)

---

## PROFESSIONAL SUMMARY

Backend-focused software engineer and full-stack developer with 3+ years of experience designing and scaling web applications, backend microservices, REST APIs, and real-time systems. Strong expertise in TypeScript and Go (Golang), with production experience across Node.js, NestJS, Hono, Express.js, Next.js, and Gin. Proficient in database architecture and schema modeling with PostgreSQL (including Row-Level Security), MySQL, Drizzle ORM, GORM, and Prisma, alongside event-driven pipelines utilizing Apache Kafka, Redis, and BullMQ. Proven track record taking features from architectural requirements through OpenTelemetry observability, automated testing, and deployment across multi-tenant SaaS, fintech capital deployment, edtech, and e-commerce platforms.

---

## EDUCATION

**Bahir Dar University** — Bahir Dar, Ethiopia  
*Bachelor of Science in Software Engineering* | Jun 2021 – Jun 2025  
- **GPA:** 3.86 / 4.00

---

## PROFESSIONAL EXPERIENCE

**Nexudy** — *Software Engineer*  
*Seattle, WA, United States (Remote) | Nov 2025 – Present*
- Engineer and maintain full-stack product features for an AI-powered capital deployment and staged-funding platform serving lenders, investors, and businesses across draw/tranche reviews, release approvals, and repayment tracking.
- Build modular backend services and responsive frontend workflows using TypeScript, Next.js, Node.js, NestJS, and PostgreSQL, integrating third-party workflows such as DocuSign e-signatures and AI-assisted memo preparation.
- Design clean relational data models, role-based approval workflows, and sealed audit records connecting funding conditions, release decisions, and payment evidence, backed by automated testing and CI/CD pipelines.

**Askuala Link PLC** — *Backend Developer*  
*Bahir Dar, Ethiopia (Hybrid / Remote) | Mar 2025 – Oct 2025*
- Contributed to an AI-powered school management and communication platform serving students, parents, teachers, and school administrators.
- Implemented secure authentication and authorization flows, message broadcasting, student grading and ranking engines, annual report/roster generation, and inventory management.
- Built and maintained performant REST APIs and real-time messaging features using Node.js, Express.js, MySQL, Sequelize, and Socket.io, improving system reliability across core modules.

**Nexus Tech Solutions** — *Full-Stack Developer Intern*  
*Addis Ababa, Ethiopia (Remote) | Nov 2024 – Feb 2025*
- Developed an administrative student-management dashboard for a beauty school, enabling course enrollment tracking, student payment management, and daily transaction review.
- Implemented automated payment tracking, overdue payment schedules using node-cron, SMS confirmations, and notifications via Afro Message API integration.
- Transitioned rapidly from frontend interface work into backend development, delivering reliable full-stack features with minimal supervision.

---

## SELECTED PROJECTS

**nest-saas-platform — Multi-Tenant Enterprise SaaS Monorepo**  
*Stack: NestJS 12, Next.js 16, TypeScript, PostgreSQL 16 (RLS), Drizzle ORM, Apache Kafka (KRaft), Redis 7, Stripe, OpenTelemetry, Fumadocs*
- Architected a spec-driven, multi-tenant SaaS monorepo (21 specs, 23 guides) with `@nest-saas/db`, `@nest-saas/core`, a NestJS 12 ESM HTTP API, a dedicated Kafka/Janitor worker, a Next.js 16 + `shadcn/ui` console, a Fumadocs OpenAPI portal, and an auto-generated `@nest-saas/sdk`.
- Enforced database-level tenant isolation via PostgreSQL 16 Row-Level Security (`SET LOCAL app.current_tenant_id`) across a 17-table Drizzle schema, alongside dual JWT refresh rotation, `nsa_live_*` PBAC API keys, `Idempotency-Key` deduplication, and `ETag`/`If-Match` optimistic locking.
- Built a Transactional Outbox + Apache Kafka (KRaft) event pipeline with DLQ replay, Stripe billing with Redis Lua/sliding-window quotas, SSRF-safe HMAC-SHA256 outbound webhooks with circuit breakers, and SHA-256 hash-chained audit logs streamed via live Redis Pub/Sub SSE.
- Instrumented full-stack observability using OpenTelemetry OTLP traces, Prometheus `/metrics`, Grafana Tempo, and provisioned dashboards, backed by 64 API Vitest/Supertest specs and Playwright live E2E suites.

**hono-commerce — Multi-Tenant E-Commerce SaaS Platform**  
*Stack: Next.js, React.js, Hono, Bun, TypeScript, Drizzle ORM, PostgreSQL, Redis, BullMQ, Socket.io, AWS S3*
- Architected an enterprise-grade multi-tenant e-commerce platform using Turborepo, Bun, Next.js (App Router), React.js, and Hono.
- Implemented 100% end-to-end type safety between the Hono backend and Next.js frontend utilizing Hono RPC and shared Zod validation schemas.
- Built an asynchronous event-driven pipeline with Redis and BullMQ featuring exponential backoff retries, dead-letter queues, and Bull-Board observability for order processing and notifications.
- Engineered dynamic wildcard subdomain routing (`[tenant].domain.com`), multi-tenant dynamic RBAC via Better-Auth, and tenant-isolated AWS S3 presigned upload workflows.

**DevVault — Developer Knowledge & Second-Brain Platform**  
*Stack: TypeScript, Next.js, React.js, Hono, Bun, Drizzle ORM, PostgreSQL, Better-Auth, Redis, BullMQ, Turborepo*
- Built a modular full-stack productivity platform connecting technical notes, code snippets, linked references, and grounded AI knowledge retrieval.
- Structured a high-performance monorepo separating web frontend, Hono REST/RPC server, and background workers using Turborepo and Bun.
- Designed relational schemas using PostgreSQL and Drizzle ORM, integrating Better-Auth and a BullMQ background worker for asynchronous indexing.

**Go RESTful Backend & Auth Service**  
*Stack: Go (Golang), Gin, GORM, PostgreSQL, Docker, RS256 JWT, Viper, NATS*
- Built a high-concurrency Go REST API featuring asymmetric RS256 JWT authentication (2048-bit RSA keys) and secure HttpOnly cookie delivery to prevent XSS attacks.
- Implemented modular service layers with Gin and GORM over PostgreSQL, utilizing native UUID primary keys, connection pooling, and Docker Compose orchestration.
- Structured decoupled messaging patterns and explored publish-subscribe workflows with NATS and Go concurrency primitives (goroutines, channels, sync).

---

## TECHNICAL SKILLS

- **Languages:** TypeScript, JavaScript, Go (Golang), SQL, HTML5, CSS3
- **Backend & APIs:** Node.js, NestJS, Hono, Express.js, Bun, Next.js API Routes, Gin (Go), REST APIs, Hono RPC, WebSockets, Socket.io, SSE, RBAC/PBAC, RS256 JWT, Stripe Webhooks, Idempotency & ETag Locking
- **Databases & Caching:** PostgreSQL (Row-Level Security), MySQL, MongoDB, Drizzle ORM, GORM, Prisma, TypeORM, Sequelize, Redis (Lua Scripts & Pub/Sub), Schema Design, Relational Data Modeling
- **Architecture & Queues:** Apache Kafka (KRaft), Transactional Outbox, BullMQ, NATS, Event-Driven Architecture, Background Workers, HMAC Webhooks & Circuit Breakers, Monorepos (Turborepo/Bun), Microservices
- **Frontend & Docs:** React.js, Next.js (App Router), Tailwind CSS, shadcn/ui, TanStack Query, Redux Toolkit, React Hook Form, Fumadocs (OpenAPI v3)
- **Cloud, Observability & Testing:** AWS (EC2, S3 Presigned URLs, RDS, SES, Route 53), Docker, Docker Compose, OpenTelemetry, Prometheus, Grafana & Tempo, Vitest, Playwright, GitHub Actions, CI/CD, Linux, Swagger/OpenAPI
