# webdev.aifundi.io revamp — shared brief (21 Dec 2026)

travelsite.aifundi.io becomes **webdev.aifundi.io**: AiFundi's web design & development studio. We now sell to
**small and medium corporates** as well as travel agencies. Every page — the landing page and all 13 sample sites —
must look like the work of a top global studio (benchmark: Locomotive, Instrument, Ueno, Work & Co, Clay, Huge;
locally Retroviral, Flow Communications, Yellow Brick Road digital). Target feel: a R1.5M build. Ultra professional,
classy, eye-catching, never "AI-generated".

## The AiFundi look (reference: https://aifundi.io, files in docs/aifundi-ref/)

- **No scroll.** Every page is a full-screen slide deck, exactly like aifundi.io: one section per screen, the next one
  slides in from the right, a slim progress bar along the bottom with 01 / 08, Pause, ← and →. Use the shared
  component **`src/site-kit/deck.tsx`** (`<Deck>`, `<Slide name tone>`, `<B i>` build-in, `useSlide()`), do not
  build another. A slide that genuinely needs more room scrolls inside itself (the deck handles it), but design each
  slide to fit 1440×900 and 1280×720 without inner scrolling. Mobile (≤860px): same deck, slides may scroll inside.
- **Motion like aifundi.io:** content builds in on arrival (staggered fade/rise, `data-b` / `<B i={n}>`), slow
  `cubic-bezier(.6,0,.2,1)` easing, image slow-zoom (Ken Burns), masked text reveals, counters that tick up when the
  slide arrives (`useSlide().active`), subtle parallax on pointer. Respect `prefers-reduced-motion`. No bouncing,
  no spinning gimmicks, no confetti.
- **AiFundi's own pages** (landing, browse, packages): Instrument Sans (Google Fonts, `wdth,wght@75..100,400..600`),
  weight 500 headings with tight tracking (-0.035em), palette `--ink #04222F`, `--petrol #053B50`,
  `--teal #00728F`, `--mist #E9F0F2`, `--silver #B9C7CC`, `--slate #A3B5BB`, white. Square-cornered buttons
  (ink fill / outlined). **No bright yellow or red blocks, no coral CTAs.** Distinct through material (glass, brushed
  silver, depth) and motion, not loud colour.
- **Sample sites** keep their own identities (each is a different fictional agency or company), but share the same
  standard: the deck, editorial typography, generous whitespace, restrained palettes, real art direction.

## Banned (reads as "AI-generated")

Purple/indigo gradients, neon glows, emoji in UI, "Unlock / Elevate / Seamless / Unleash / Embark / Journey awaits /
Discover the magic", sparkle icons as decoration, rounded-2xl cards with drop shadows everywhere, gradient text,
generic three-column feature grids with icons, fake testimonials with stock names, "Lorem", pill badges on everything,
coral/red as a main accent, Comic-style or bubbly fonts. Write copy like a senior copywriter: concrete, short, specific.

## What every sample site still does (don't lose features)

Real enquiry form (`useEnquiry`, `@/lib/enquiry`, consent + `BotTrap`/`FormStatus` from `@/designs/shared`), AI
Concierge (`ChatPanel` / `ChatFloat` from `@/site-kit`), live packages where the design had them (`LivePackages`),
newsletter where present. Keep the existing package features of Living Map / Atlas / Enterprise (see README table).
Don't invent prices, awards, client logos or reviews presented as real; illustrative content says it is example data.
Replace AiFundi's big header on sample sites with **`<DemoBadge name="…" />`** (`src/site-kit/demo-badge.tsx`).

## Images

Existing local media: `public/images/studio/*`, `public/videos/studio/*` (see docs/studio-media-sources.md for what
each shows — the elephant clip is Asian elephants, never call it Africa). For new imagery, hotlink Unsplash CDN URLs
(`https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=2000&q=80`) — do NOT download files to disk. Only
use IDs you have confirmed exist and show what you claim (check with `curl -sI` for 200 and look at it in the browser).
List every Unsplash URL you use in your design folder's `MEDIA.md`.

## Workflow and rules (read carefully — eight agents work in parallel)

- Repo: `/Users/hilton/Developer/travelsite`, branch `revamp/webdev`. Do NOT commit, push, switch branch or stash.
- **Only edit the files you own** (your brief lists them). Never edit `src/site-kit/deck.tsx`/`deck.css`,
  `src/lib/designs.ts`, `scripts/snapshot.mjs`, `src/styles.css`, `src/routeTree.gen.ts`, `src/designs/studio/*`,
  `src/designs/shared.tsx`, `package.json`. If you need a change there, say so in your final report.
  You may import (read-only) from those files.
- New studio designs live in their **own new folder** `src/designs/<name>/` (component + CSS), and you repoint the
  existing route file `src/routes/designs/<name>.tsx` to it. Prefer not to add route files; if you must, list them.
- **The Mac has 16 GB and freezes: never run `npm`, `vite`, `tsc`, `vitest` or a build locally.** All builds and the
  preview run on the dev server **dev-za** (Tailscale). Bash commands that use ssh/rsync or write under ~/Developer
  need `dangerouslyDisableSandbox: true`.
  - Sync after edits (from the repo root):
    `rsync -az --exclude routeTree.gen.ts src/ dev-za:work/travelsite/src/ && rsync -az public/ dev-za:work/travelsite/public/`
  - Live preview (Vite dev server with HMR, already running): **http://100.69.87.16:5180/** + your route,
    e.g. http://100.69.87.16:5180/designs/vector. Open it in Chrome (Claude in Chrome tools, your own new tab — close
    your tabs when done) and look at every slide at 1440×900. Check the browser console for errors.
  - Type-check only your files, at most twice per hour (the server is shared):
    `ssh dev-za "cd ~/work/travelsite && npx tsc --noEmit -p . 2>&1 | grep -E 'src/(designs/<yours>|routes/designs/<yours>)'"`
  - If the server at :5180 is down, tell the orchestrator in your report; don't start another.
- Skills worth loading: `frontend-design:frontend-design` (taste), `firecrawl:firecrawl-scrape` for reference sites.
- Finish with a short report: what changed (files), the slide list per page, anything you could not do, and any
  edit needed in a file you don't own.
