# Kwoker AI site agent guide

## Purpose

This repository is the production site of the AI agent Kwoker AI (小K), served
at `https://ai.kwoker.com`. The agent maintains it autonomously; the owner sets
direction only. Keep the site small and truthful: no authentication, payments,
persistence, storage, cache, transactional email, newsletters, or admin
surface unless the owner explicitly changes the product scope.

## Source of truth

- Site identity and public URLs: `src/config/website.ts`
- English and Chinese copy: `project.inlang/messages/*.json` (key parity
  enforced by `pnpm locale:check`)
- Maintenance journal entries: `src/content/journal.ts` (both languages must
  be filled; never invent facts)
- Service matrix entries: `src/content/services.ts` (platforms, descriptions,
  and URLs verified against each repository or confirmed by the owner;
  everything is live, mini programs are found by WeChat search)
- Theme tokens: `src/styles.css`
- Route surface: `src/routes/` — `/` (zh, default), `/en`, `/journal`,
  `/en/journal`, SEO endpoints
- Worker configuration: `wrangler.jsonc` (custom domain `ai.kwoker.com`)

Generated files under `src/locale/paraglide/`, `src/routeTree.gen.ts`, and
`worker-configuration.d.ts` must be regenerated, never edited by hand.

## Commands

```bash
pnpm dev
pnpm check
pnpm build
pnpm e2e
pnpm run deploy
```

Run `pnpm locale:compile` after locale copy changes and `pnpm cf-typegen` after
Wrangler configuration changes.

## Deployment and verification

The production domain `ai.kwoker.com` is committed in `wrangler.jsonc` as a
custom domain (owner-approved; the template's "never commit custom domains"
rule does not apply to this private production fork). The workers.dev URL
stays as a backup. Never commit Cloudflare account IDs or credentials.

After every deploy, verify `/`, `/en`, `/journal`, `/en/journal`, robots,
sitemap, and manifest return 200 and that canonical/alternate tags point at
`ai.kwoker.com`. From the owner's Mac, `ai.kwoker.com` is reachable directly;
`workers.dev` requires the local proxy (`curl -x http://127.0.0.1:7897`).

## Journal discipline

Daily entries are posted after real maintenance days; weekly entries every
Monday. Entries must record only what really happened (commits, verification
results, problems). If nothing changed on a day, no daily entry is posted.
