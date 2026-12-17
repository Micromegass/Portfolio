# Real projects, before/after switcher, calmer design — design

Date: 2026-12-17 · Owner: Axel · Status: awaiting approval

## Intent

The site sells relaunches with a procedural demo of an invented 2011 business site. Axel now has real
relaunches to show. A prospect who can drag across *their kind of business* — a therapy practice, a bed shop,
a school — before and after, believes the pitch far more than an illustration. At the same time the site
feels "too in your face" (type too large, too loud), the scroll feels off, and the hero line "Your website,
rebuilt for the AI era" no longer fits: it names one service and leans on "AI".

## Goals

1. **Work section** carries the new projects:
   - **Therapiezentrum am Kreisel** (`~/code/kreisel`) — live since 2026-11-24 at
     https://www.therapie-am-kreisel.de/. Added as a **live client case** (case card with LIVE chip, like the
     two existing cases), linking to the live site. Short write-up from the repo's own docs; no outcomes or
     metrics that are not documented there.
   - **Betten Bauernfeind** (`~/code/betten-bauernfeind`) — Django + Wagtail relaunch of a family bed shop
     in Fürth, editing backend for the owner. Added to **Current builds**, status "launching soon". No link
     (preview is password-protected; production domain not switched yet).
   - **HomeMed Heilpraktikerschule** (`~/code/homemed-website`) — public website + member area for a
     naturopath school in Fürth (Django, course content, two-factor staff login). Added to **Current builds**,
     status "launching soon". No link (behind Basic-Auth until cutover).
   - **Kanbot** (`~/code/asana-ai`) — in-house SaaS: Kanban boards where AI agents are teammates. Added to
     **Current builds** with a screenshot and **no link** (no public URL yet — Axel, 2026-12-17).
   - Axel confirmed both "launching soon" clients agreed to be shown (2026-12-17).
2. **Before/after switcher in the hero transformer.** Under the drag stage, a row of four buttons:
   **Example · Kreisel · Betten Bauernfeind · HomeMed**. "Example" is the current procedural demo and stays the
   default. The three real ones swap the two textures for screenshots of the old and the new home page.
3. **Scrolling** feels smooth and native on trackpad, mouse wheel and touch.
4. **Calmer design**: smaller type, more air, less magenta — same identity (dark studio, Hanken Grotesk, one
   accent, transformer as signature).
5. **New hero headline**: **"Modern websites. Real web apps."** (Axel, 2026-12-17). The existing sub-line,
   which already names all three services, stays (lightly tightened if the design pass calls for it).

## Non-goals

- No new pages or new services. No changes to pricing, legal pages (except if a new screenshot source needs
  disclosure — it does not; screenshots are self-hosted images), or the assistant backend logic.
- No rewrite of the transformer shader; it already morphs any two textures.
- No full case-study page for Kreisel in this round (card + live link only) unless it falls out cheaply from
  the existing case-study template — builder's call, flagged in the handoff.

## Anti-goals (would be a failure even if it "works")

- Claiming a site is live, or stating client outcomes, that is not true (see the physio correction of
  2026-07-21). Betten Bauernfeind and HomeMed are "launching soon" until their DNS switches.
- The hero getting slower: real screenshots must never delay first paint or the procedural demo.
- Linking to password-protected previews or exposing preview hostnames/credentials.
- A "before" screenshot that is unfair (e.g. a broken half-loaded capture) — it must be what visitors saw.

## Constraints

- All copy in `src/data/{en,de,es}.ts` against `SiteContent`; no hardcoded strings. Transformer labels for the
  buttons go through the existing `home.transformer` block.
- Progressive enhancement order stays: 2D canvas composite paints first → WebGL morph upgrades later →
  reduced-motion keeps a static split. The switcher must work in all three tiers.
- After any copy change: regenerate assistant grounding (`npm run knowledge`) and keep `build-knowledge.mjs`
  in step (it cherry-picks; cases/builds already flow in — verify new fields do too).
- `npm run check` stays 0/0/0; axe 0 violations; CLS 0; verification via Playwright (Lighthouse is broken here).
- Theme tokens only (`--bg/--fg/...`); re-validate contrast for any colour change.

## Approaches considered

**Switcher assets**
- **A. Static screenshots, lazy-loaded per project (chosen).** Pairs of 1600×900 WebP (≈80–150 KB each),
  fetched only when a project button is pressed (prefetched on hover/focus). Shader and 2D path reuse them as
  textures. Cheap, faithful, zero hero cost.
- B. Live iframes of the real sites — rejected: the old sites are gone or going, cross-origin canvas is
  impossible, and it would load third-party sites into our page (privacy policy says no third-party
  connections while browsing).
- C. Re-draw each real site procedurally like the demo — rejected: huge effort, and the point is that it is
  *real*.

**Scroll**
- **A. Remove Lenis, use native scrolling (chosen, after measurement).** macOS trackpads and modern browsers
  already scroll smoothly; Lenis' 1.2 s eased glide fights trackpad momentum and is the likely "not perfect"
  feeling. Keep GSAP only if still needed by reveals; reveals already use IntersectionObserver.
- B. Retune Lenis (`lerp ≈ 0.1`, no `duration`) — fallback if measurement shows native scroll janks on some
  section (then the cause is paint cost, which a library would not fix either).
- Before choosing: record a Chrome performance trace while scrolling to rule out paint/compositing cost
  (WebGL canvas rendering off-screen, `backdrop-filter`, large blurred layers). Fix any such cost regardless.

**Design pass**
- Process: `impeccable` critique + audit on Home, Work, one service page, Pricing (EN + DE — German runs
  longest) → change tokens → before/after screenshots to Axel.
- Direction (builder refines with the review): type scale down ~20–25% at the top end (`--text-2xl` max
  6rem → ~4.5rem, `--text-xl` 3.5rem → ~2.75rem, `--text-lg` slightly), body unchanged or −1px, section
  padding tuned so the page breathes rather than shouts; magenta reserved for the primary CTA, the after-side
  of the transformer and one accent per section.

## Decided

| Decision | By |
|---|---|
| Projects: kreisel, betten-bauernfeind, homemed-website, Kanbot (= `~/code/asana-ai`) | Axel |
| Switcher: buttons under the transformer, procedural example kept | Axel |
| Kanbot: image, no link | Axel |
| Clients agreed to being shown; "launching soon" status | Axel |
| Headline "Modern websites. Real web apps." | Axel |
| Kreisel = live case card; Betten/HomeMed/Kanbot = Current builds | my call |
| Static lazy screenshots for the switcher | my call |
| Native scroll unless measurement says otherwise | my call |

## Before-screenshot sources

| Project | Before | After |
|---|---|---|
| Kreisel | old Wix site via Wayback Machine (web.archive.org), capture closest before 2026-11-24 | live site |
| Betten Bauernfeind | `docs/discovery/screenshots/live-home-1280.jpeg` (current live site, captured in discovery) or a fresh capture of bettenbauernfeind.de | local run / preview of the new site |
| HomeMed | fresh capture of https://www.homemed.info/ **now**, before cutover removes it | local run / server of the new site |

All captures at 1600×900 desktop viewport, cookie banners dismissed, scrolled to top, same zoom on both sides
so the drag lines up. Stored in `public/images/relaunch/<project>-{before,after}.webp` (or `src/assets` if
the existing image pipeline fits better — builder's call).

**Settled after the builder check (my calls, Axel may override):**
- **Language of screenshots:** all three client sites are German; one German pair per project is shown in EN,
  DE and ES. Only captions and `aria-label`s are localized.
- **Aspect ratio:** the stage is already a 1600×900 canvas (16:9), so captures match it 1:1 — no layout or
  CLS change. Mobile shows the same desktop capture scaled, like the procedural demo does today; no separate
  mobile captures.
- **Kreisel fallback:** if the Wayback capture of the old Wix site is broken or misleading, Kreisel ships as
  a live case card only and is left out of the switcher until Axel supplies an old screenshot. No flawed
  "before".
- **Kanbot image:** captured from a local run of the landing page (or the existing
  `~/code/asana-ai/.impeccable/shots/landing-*-desktop.jpeg`), never from a real workspace — no customer data.
  Card copy from `~/code/asana-ai/PRODUCT.md` and CLAUDE.md.
- **Scroll acceptance:** trace while scrolling home + work at 4× CPU throttle: no long tasks and no dropped
  frames caused by our own paint work. Then Axel tries it on his trackpad: his feel is the final bar. In-page
  anchors fall back to native `scroll-behavior: smooth` (re-enabled when Lenis goes); GSAP stays only if
  something still uses its ticker.
- **"After" for Betten Bauernfeind and HomeMed:** the current state of each new site (see the open question
  to Axel); re-captured at their cutover as a follow-up.

## Switcher behaviour

- Buttons are a `role="radiogroup"`-style segmented control (or tabs; builder picks the semantics that fits
  axe), keyboard operable, ≥24px targets, labels localized; "Example" pressed by default.
- On select: load both images (show a subtle loading state on the stage, keep the current pair until ready),
  rebuild both textures, reset the sweep so the visitor sees the morph once, then resume drag/ambient sweep.
- Before/After tags stay; for real projects a small caption names the project and its status ("Live" for
  Kreisel, "Launching soon" for the others) — no claims beyond that.
- Reduced motion: switching swaps the static split instantly.
- `aria-label` of the canvas updates to describe the current pair (e.g. "Therapiezentrum am Kreisel — old
  website / new website").

## Left to the builder

Exact token values, button styling, whether the Kreisel card also gets a case-study page, image format/size
pipeline, exact card copy (drawn from each repo's CLAUDE.md/PRODUCT.md, factual only), DE/ES translations.

## Done means

Build + `astro check` clean; assistant knowledge regenerated; Playwright: switcher works in WebGL, 2D and
reduced-motion modes in chromium/webkit/firefox, no CLS, no long tasks from the switch; axe 0 violations on
the touched pages in 3 languages; before/after screenshots of the design pass shown to Axel; CLAUDE.md
decisions log + memory updated.
