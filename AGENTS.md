# edmealem.dev Agent Rules & Conventions

## 1. Author Profile Identity
- For all blog posts, metadata, and author profile cards, the author photo must always be `/edmealem_kassahun.jpg` (found in `public/edmealem_kassahun.jpg`).
- Never use generic placeholder avatars for the author.
- Author handles:
  - X / Twitter: `https://x.com/edmealem_k` (`@edmealem_k`)
  - GitHub: `https://github.com/edmealem-k` (`edmealem-k`)
  - Portfolio: `https://edmealem.dev`

## 2. Blog Cover Image Standards
- All blog post covers must be 16:9 landscape (`1200x675` or `2400x1350`), saved in both `.webp` and `.jpg` under `public/images/blog/`.
- Must follow the editorial developer card style:
  - Deep dark graphite/slate background (`#090d16`) with subtle ambient glow and grid.
  - Category pill badge.
  - Post Title and descriptive Subtitle.
  - Official vector technology icons for the tools discussed in the article (Drizzle, PostgreSQL, TypeScript, Node.js, BullMQ, Redis, Go, etc.).
  - Right-hand floating translucent glass tech stack card.
  - Footer bar featuring verified social handles: `x.com/edmealem_k` and `github.com/edmealem-k`.
- To generate or regenerate blog covers, use the script:
  ```bash
  bun run scripts/generate-all-covers.ts
  ```

## 3. Technical Blog Authoring & Blueprint Standards
- **Code-First, Production-Grounded Writing**:
  - Every technical blog post under `content/blog/*.mdx` must be grounded in a real, inspected codebase (such as `hono-commerce` or another verified project) rather than generic toy snippets.
  - Read the actual source files before writing so file paths, symbol names, schemas, and behaviors are 100% accurate.
  - Write posts so they work simultaneously as: (1) a **production engineering blueprint** (an engineer or AI agent can replicate the exact architecture from the post), and (2) a **technical interview reference** (explaining *why* design choices, trade-offs, and internals matter).
- **Rich Code Snippets & Formatting**:
  - Include complete, realistic TypeScript/SQL/config snippets with explicit file-path comments (e.g. `// packages/queue/src/connection.ts`).
  - Use Markdown tables for trade-off matrices, layer boundaries, and interview quick-reference summaries, plus blockquotes (`>`) for prerequisites, scope notes, and critical gotchas.
- **Architectural SVG Diagrams**:
  - Create custom dark-slate (`#090d16` / `#111827`) architectural SVG diagrams under `public/images/blog/<topic>.svg` with clear `viewBox`, `<title>`, `<desc>`, and `*Figure N: ...*` captions.
  - Never use an architectural SVG diagram as `coverImage`—always generate a branded 16:9 `.webp`/`.jpg` cover via `scripts/generate-all-covers.ts` and reserve SVGs for inline figures inside the article body.
- **Cross-Linking via `relatedPosts`**:
  - Use the `relatedPosts: ["slug-a", "slug-b"]` frontmatter field to link posts that build on or depend on each other (shown in the sidebar's **Related** section). Do not rely on global featured-post lists.
- **Verification**:
  - After adding or editing a blog post, always run `npx vitest run tests/unit/content.test.ts` and `npx tsc --noEmit`.
  - See `.agents/skills/technical-blog-authoring/SKILL.md` for the full authoring checklist.
