# Sonar — Phase 1 Prototype

Internal portfolio discovery and outreach prototype for a corporate VC team.

> The full plan lives at `../../.claude/plans/let-s-plan-together-below-serene-lynx.md`.

## Run locally

```bash
cd sonar
npm install        # one-time, only if node_modules is incomplete
npm run dev
```

Then open <http://localhost:3000>.

## Project layout

```
app/
  layout.tsx              Header + global toaster
  page.tsx                Home (hero, theme tiles, Featured row)
  discover/page.tsx       Card stack + filters + Next-up preview
  company/[id]/page.tsx   Full profile
  pipeline/page.tsx       Saved + Requested + Reset Demo
  not-found.tsx           404

components/
  Header.tsx, PipelineCountChip.tsx
  ThemeTile.tsx, FilterBar.tsx, MatchCount.tsx
  CompanyCard.tsx, CompanyCardStack.tsx, CardActionBar.tsx
  CompanyProfile.tsx, PipelinePanel.tsx, ResetDemoButton.tsx
  RecentUpdateBadge.tsx, EmptyState.tsx
  ui/                     Button, Card, Badge, Input, Dialog, Toaster

lib/
  types.ts                CompanyBase + CompanyEnrichment split
  themes.ts               Theme catalogue + accent colors
  store.ts                Zustand store, persisted to localStorage, hydration-safe
  utils.ts                cn(), slugify()
  data/companies.ts       Placeholder seed (12 companies)
```

## Data: swapping in the real mapping list

The placeholder seed at `lib/data/companies.ts` is intentionally close in shape
to the data mapping list. Each entry uses only the base fields:

- `id` (slug)
- `name`
- `alias?`
- `businessDescription`
- `themes` (array — allows multi-theme)
- `region`

To replace the seed with the real data:

1. Open `lib/data/companies.ts`.
2. Replace the `companies` array with rows from the mapping list, keeping the
   six base fields above for every row.
3. (Optional) Re-add the enrichment fields for a small high-priority subset:
   `founder`, `businessModel`, `targetMarket`, `coreProducts`,
   `keyCapabilities`, `whyThisMayMatter`, `recentUpdate`, `tags`.
4. Save. The dev server hot-reloads.

The store key is `sonar-demo-v1` in localStorage. Bump the suffix in
`lib/store.ts` if you ever change the saved/requested shape.

## Demo flow (the under-1-minute target)

1. Land on Home → click an **AI** / **Payments** / etc. theme tile.
2. Discover page filters to that theme; browse the deck with **💅 Pass / ❤️ Save / 🔥 Request Intro**.
3. Header chip updates: `1 saved · 1 intros`.
4. Click **Pipeline** to see Saved + Intro Requested columns.
5. Click **Reset Demo** to return to a clean state.

## Tech

Next.js App Router · TypeScript · Tailwind CSS · shadcn-style UI primitives ·
Framer Motion (subtle motion) · Lucide (icons) · Zustand (state) · localStorage
(persistence). No backend, no auth.

## Notes

- Running this from a Google Drive (`My Drive\…`) path makes installs and the
  file watcher much slower than a local SSD path. If dev becomes painful,
  copy the project to e.g. `C:\Users\<you>\projects\sonar`, delete
  `node_modules`, and `npm install` once at the new location.
- All persisted-state UI (header chip, save/request buttons, filter chips,
  pipeline lists) is gated by `useHydrated()` from `lib/store.ts` to avoid SSR
  / client hydration mismatches. Keep this guard in place when adding new
  components that read from the store.
