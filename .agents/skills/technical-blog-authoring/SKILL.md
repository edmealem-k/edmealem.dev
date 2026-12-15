---
name: technical-blog-authoring
description: Author deep, production-grounded technical blog posts for edmealem.dev with real codebase snippets, custom SVG architectural diagrams, branded 16:9 covers, and per-post relatedPosts cross-links.
---

# Technical Blog Authoring Skill (`edmealem.dev`)

Use this skill whenever creating or upgrading a technical blog post in `content/blog/*.mdx`.

## 1. Research the Source Codebase First
- Read the actual implementation files in the target repository (e.g., `hono-commerce`) before writing a single line of prose.
- Verify exact file paths, exported symbols, Zod schemas, database queries, error handling, and test patterns.
- Never invent APIs, options, or behaviors that do not exist in the referenced repo.

## 2. Structure for Two Audiences: Builders & Interviewers
Every deep-dive post should be comprehensive (no artificial word-count cap) and structured to serve as both:
1. **An Agent/Engineer Blueprint**: Clear package boundaries, directory layout, env schemas, contracts, implementation snippets, and a final **Blueprint Checklist** so someone could rebuild the exact system from the article.
2. **An Interview & Production Reference**: Deep explanations of *why* (e.g., Redis blocking connections, `maxRetriesPerRequest: null`, stalled jobs, atomic `WHERE ... RETURNING` vs `SELECT`+`UPDATE`, `jobId` retention windows, `Promise.allSettled` non-blocking side effects) plus a quick-reference comparison table.

## 3. Visuals: Branded Cover + Inline SVG Architecture Diagrams
- **Cover Image (`coverImage`)**:
  - Add an entry to `scripts/generate-all-covers.ts` and run `bun run scripts/generate-all-covers.ts` to generate `public/images/blog/<slug>.webp` and `.jpg`.
  - Never use an inline diagram SVG as `coverImage`.
- **Inline Architectural Diagrams**:
  - Author 2–3 custom SVG diagrams in `public/images/blog/*.svg` using the `#090d16` → `#111827` dark-slate palette, `#131c2e` / `#0f1b24` cards, `#34445e` strokes, and semantic accents (`#60a5fa`, `#34d399`, `#fbbf24`, `#c4b5fd`).
  - Include `<title>` and `<desc>` for accessibility, embed with `![Alt text](/images/blog/diagram.svg)`, and follow with `*Figure N: Caption.*`.

## 4. Frontmatter & `relatedPosts` Cross-Linking
```yaml
---
title: "..."
slug: "..."
description: "..."
date: "YYYY-MM-DD"
updatedAt: null # or "YYYY-MM-DD"
author: "edmealem"
tags: ["Node.js", "TypeScript", "..."]
featured: true
published: true
coverImage: "/images/blog/<slug>.webp"
coverImageAlt: "..."
relatedPosts: ["prerequisite-or-companion-slug"]
---
```
- Update `relatedPosts` on both the new post and any prerequisite/companion posts so they cross-link bidirectionally in the sidebar **Related** section.

## 5. Verification Before Committing
Run:
```bash
npx vitest run tests/unit/content.test.ts && npx tsc --noEmit
```
