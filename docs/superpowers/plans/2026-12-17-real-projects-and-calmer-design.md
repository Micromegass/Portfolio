# Real projects, before/after switcher, calmer design — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show Kreisel, Betten Bauernfeind, HomeMed and Kanbot on the site, let visitors drag-compare the three real relaunches in the hero, make scrolling native-smooth, calm the type scale, and change the headline.

**Architecture:** Static Astro site. Real before/after pairs are 1600×900 WebP files in `public/images/relaunch/`, loaded on demand by `transformer.ts`, which already blends any two image sources (2D composite + WebGL shader). Copy lives in `src/data/{en,de,es}.ts`.

**Tech Stack:** Astro 7, TypeScript, Three.js, Playwright (verification only, scratchpad scripts), sharp/cwebp for image conversion.

**Spec:** `docs/superpowers/specs/2026-12-17-real-projects-and-calmer-design-design.md`

## Global Constraints

- All copy in `src/data/{en,de,es}.ts` via `SiteContent`; no hardcoded strings in components.
- Headline: EN "Modern websites. Real web apps." — DE "Moderne Websites. Echte Web-Apps." — ES "Sitios web modernos. Aplicaciones web reales."
- Status wording: Kreisel = live; Betten Bauernfeind and HomeMed = "launching soon"; Kanbot = in-house, no link.
- No claims of outcomes or metrics not in the source repos.
- Enhancement order unchanged: 2D paints first → WebGL later → reduced motion = static split.
- `npm run check` 0/0/0, `npm run build` passes, axe 0 violations, CLS 0.
- Regenerate assistant knowledge after copy changes (`node scripts/build-knowledge.mjs`).

## Review Focus

1. Switching projects while WebGL is mid-upgrade (texture swap before `webgl` exists) → the new pair must still appear once WebGL takes over.
2. Rapid clicks across projects → the last click wins; an earlier slow image load must not overwrite it.
3. A real-project image fails to load → keep the current pair, unlock the buttons, no console error spam.
4. Reduced motion → switching repaints the static split immediately.
5. Keyboard users → buttons reachable with Tab, `aria-pressed` updated, canvas `aria-label` names the current pair.

Each is checked in the Task 2 Playwright script.

---

### Task 1: Capture before/after screenshots

**Files:**
- Create: `public/images/relaunch/{kreisel,bauernfeind,homemed}-{before,after}.webp`, `public/images/builds/{bauernfeind,homemed,kanbot}.webp` (or alongside existing build images — follow the existing `work.builds[].image` convention)
- Scratch: `$SCRATCH/capture.mjs`

- [ ] Capture homemed.info (old Wix) **first**, 1600×900 viewport, cookie banner dismissed, after fonts/images settle.
- [ ] Kreisel before: Wayback Machine snapshot of therapie-am-kreisel.de from before 2026-11-24; hide the Wayback toolbar (`#wm-ipp-base`), wait for Wix images to load; inspect. If broken, follow the spec fallback.
- [ ] Kreisel after: live site. Betten before: `docs/discovery/screenshots/live-home-1280.jpeg` re-rendered to 16:9, or a fresh capture of bettenbauernfeind.de. Betten/HomeMed after: run the new site locally (or the preview with its password from the local secrets file — never committed) and capture.
- [ ] Kanbot: landing-page capture (no workspace data).
- [ ] Convert to WebP q≈78, ≤160 KB each; look at every image before committing.

### Task 2: Project switcher in the transformer

**Files:** Modify `src/scripts/transformer.ts`, `src/components/Transformer.astro`, `src/data/{types,en,de,es}.ts`.

**Interfaces:**
- Data: `home.transformer.pickLabel: string`, `home.transformer.projects: { key: string; label: string; caption?: string; alt: string }[]` — first entry `key: 'example'` = procedural demo.
- `initTransformer(options)` returns `{ setPair(key: string, before: CanvasImageSource, after: CanvasImageSource): void }` via a promise or callback; Transformer.astro loads images (`new Image()`, `decode()`) and calls it. Example uses the procedural canvases.

- [ ] Write `$SCRATCH/switcher.spec.mjs` (Playwright): click each project button → `aria-pressed="true"` on it only, canvas `aria-label` contains project name, pixel sample at (5%, 50%) differs between example and kreisel; rapid click kreisel→homemed→example ends on example; reduced-motion context repaints; blocked image request keeps previous pair and no page error.
- [ ] Run against current build → FAIL (no buttons).
- [ ] Implement: `paint2d` reads mutable `before/after`; WebGL path swaps `uA/uB` textures (dispose old, `needsUpdate`); `setPair` resets sweep (`t0 = now`, `split = 0.12`, `auto = true` unless reduced). Token per request so stale loads are dropped. Prefetch on `pointerenter`/`focus`.
- [ ] Buttons: segmented control under the frame, `aria-pressed`, ≥24px targets, theme tokens. Caption line shows project + status.
- [ ] Run spec → PASS. Commit.

### Task 3: Work section + headline copy

**Files:** `src/data/{en,de,es}.ts`, case card data (follow existing `cases` structure), `work.builds`.

- [ ] Kreisel live case card with LIVE chip and link to https://www.therapie-am-kreisel.de/ — copy from `~/code/kreisel/CLAUDE.md`/`PRODUCT.md`.
- [ ] Builds: Betten Bauernfeind, HomeMed (status launching soon, no preview link), Kanbot (in-house, no link).
- [ ] Headline arrays per Global Constraints.
- [ ] `npm run check` 0/0/0; regenerate knowledge; verify the new entries appear in `backend/src/knowledge.generated.ts`. Commit.

### Task 4: Scroll

- [ ] Trace scrolling home at 4× CPU throttle (Playwright CDP): record long tasks and frame times with Lenis.
- [ ] Remove Lenis (and GSAP ticker if unused), restore native `scroll-behavior: smooth` for anchors (reduced-motion: auto). Re-trace; expect no long tasks during scroll.
- [ ] Fix any paint cost found (e.g. transformer loop while off-screen, backdrop-filter). Commit.

### Task 5: Calmer design pass

- [ ] Run impeccable critique/audit + `npx impeccable detect` on home/work/pricing; screenshot before.
- [ ] Type tokens: `--text-2xl` max ~4.5rem, `--text-xl` max ~2.75rem, `--text-lg` max ~1.6rem; section spacing and accent usage per review.
- [ ] Re-check DE/ES headline wrapping at 320/768/1440; screenshot after. Commit.

### Task 6: Verify + docs

- [ ] Build; Playwright: 0 JS errors, CLS 0, axe 0 on home/work/pricing × 3 languages; chromium/webkit/firefox switcher smoke.
- [ ] Update CLAUDE.md (decisions, headline, switcher, scroll), memory. Commit.
