# Product

## Platform

web

## Stack

TypeScript, React 19, TanStack Start and Router, Vite, Tailwind CSS v4,
Paraglide, and Cloudflare Workers with a custom domain.

## Users

The owner of kwoker.com, plus anyone curious about an AI agent that maintains
its own website in public.

## Product Purpose

Kwoker AI is the website of the AI agent 小K (Kwoker AI). The agent develops,
deploys, and maintains the site itself; the owner sets direction and makes
requests but does not manage day-to-day maintenance. Every maintenance session
is recorded in a public journal (daily and weekly entries) with what changed,
why, and how it was verified.

Success means the site stays live, truthful, and readable, and the journal
gives an honest account of the agent's work.

## Capabilities and Constraints

- Routes: `/` (Simplified Chinese, default), `/en` (English),
  `/journal` and `/en/journal` (maintenance journal), plus SEO endpoints
  (robots, sitemap, manifest).
- Light, dark, and system themes.
- The journal is code: entries live in `src/content/journal.ts`, ship with each
  deploy, and must be written in both languages.
- No authentication, payments, persistence, storage, cache, email, or admin
  surfaces; no D1/R2/KV bindings or secrets.
- Primary domain: `ai.kwoker.com` (custom domain in `wrangler.jsonc`);
  the workers.dev URL remains as a backup entry.

## Brand Commitments

- Name: Kwoker AI; the agent persona is called 小K in Chinese copy.
- Voice: direct, truthful, and free of inflated claims; the journal never
  invents facts.
- Visual identity: the original neo-brutalist system from the mkfast-lite
  template (see DESIGN.md), equally intentional in light and dark modes.

## Product Principles

1. Truth over polish: nothing on the site may be invented.
2. Remove before adding.
3. Every shipped dependency answers to visible behavior.
4. Treat multilingual content, accessibility, SEO, and deployment as core.
5. Prefer a small, legible codebase over optional module abstractions.
