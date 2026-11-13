# Plan: Fan-out subagents to apply Figma design to remaining pages

Figma: https://www.figma.com/design/jteVlo2aShdFFHeu2heS4h/DISKOMINFO-MALANG?m=dev (file confirmed public, title "DISKOMINFO MALANG")
Repo: `portaldata-ex` (Vue 3 + TS + Vite + Tailwind v4), branch `frontend-update`

## Scope rules (apply to EVERY subagent)

- **Design-only.** Do not change features, logic, routes, API calls, data files, composables, or stores.
- Do not touch pages already updated: `HomeView`, `PublicationListView`, `InfographicsListView`, `views/admin/*` (+ their components).
- Dashboard list: do NOT change the number of cards or their redirects — `src/data/dashboards.ts` (3 entries + `route` fields) is frozen.
- Dataset detail: update the per-dataset detail page **including all metadata tabs** (kegiatan / variabel / indikator).
- Match the design language already applied in the homeview/publikasi/infografis commits: `font-display` (DM Serif Display) headings, accent `#e84e20`, teal `#4e9090`, text `#2d3340`, borders `#e8e7e4`, white surfaces, `rounded-lg` cards — but the Figma file is the source of truth; reconcile with it.
- Each subagent edits ONLY its assigned files (see ownership below). Do not edit `components/base/*`, `components/common/*`, `components/layout/*`, `style.css`, `data/*`, `api/*`, `router/*` — report blockers instead.
- Keep all props/emits/v-models of touched components intact so callers keep working.
- Verify with `npm run build` (vue-tsc + vite build) and `npm run lint`; visually check `npm run dev` for the touched routes.

## Figma access (DECIDED: personal access token via REST API)

The `plugin:figma:figma` MCP server failed to connect this session (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`) and `plugin:playwright:playwright` timed out. The file itself is public (oEmbed resolves, title "DISKOMINFO MALANG"), so this is a connection problem, not an access problem.

**Chosen approach (user decision, 2026-11-06):** provide a Figma personal access token via env var (e.g. `FIGMA_TOKEN`, never committed — `.env`/`.env.local` is gitignored; do NOT write it into the repo or plan). Subagents call the REST API with it:

- `GET https://api.figma.com/v1/files/jteVlo2aShdFFHeu2heS4h` — full node tree (page/frame names, layout, text)
- `GET /v1/files/:key/nodes?ids=<nodeIds>` — per-frame detail (fills, strokes, typography, effects)
- `GET /v1/files/:key/variables/local` + `/styles` — design tokens (colors, text styles)
- `GET /v1/images/:key?ids=<nodeIds>&format=png&scale=2` — render frames to PNG for visual reference

Each Wave-2 subagent prompt will include: file key `jteVlo2aShdFFHeu2heS4h`, the Figma page/frame names for its routes, the PAT env var name, and the exact REST endpoints above. Fallback if the PAT isn't ready: user exports per-page PNG + spec into `docs/figma/`.

Dispatch is on hold until the user says go.

## Dispatch log (2026-11-06)

- PAT provided by user; connection verified: `GET /v1/files/jteVlo2aShdFFHeu2heS4h` → 200, file "DISKOMINFO MALANG", pages `0:1 WIREFRAME`, `51:2 High-Fidelity`. `/variables/local` → 403 (missing `file_variables:read` scope) — agents read tokens from node JSON instead.
- Figma frame → route map (High-Fidelity page `51:2`): Dataset list `142:2647`; Dataset detail `315:1082`; metadata tabs `315:1081` kegiatan / `315:1080` variabel / `315:1077` indikator; Dashboard list `142:2830` (grid `142:2882`); Commodity `142:3327`; UMKM `332:10`→`142:4453`; Tentang `230:409`; Privasi `230:410`; Grafik `241:27`; Jadwal `305:6`; Stunting `200:2`/`200:104`.
- PAT stored outside the repo at `C:\Users\lio\figma-scratch\FIGMA_TOKEN.txt` (scratch only — never committed; delete after the work). Subagent prompts reference the file instead of embedding the token (embedding it in Agent prompts tripped the credential-leakage classifier).
- Dispatched in one parallel burst (7 agents, disjoint file ownership): shared-tokens, dataset-list, dataset-detail+metadata, dashboard-list (data/dashboards.ts frozen), umkm (2 pages), commodity, static-pages.

## Wave 1 — shared design tokens (1 agent, runs FIRST)

Owner: one agent. Files: `src/style.css`, `src/App.vue`, `src/components/base/*` (BaseButton, BaseCard, BaseInput, BaseSelect, BaseBadge, BasePagination, BaseSkeleton), `src/components/common/*` (LoadingState, ErrorState, EmptyState, ScrollReveal, StatCard), `src/components/layout/*` (PageContainer, AppBreadcrumb, AppNavbar, AppFooter, MobileNavigation).
Task: align shared tokens/components with the Figma design system (colors, radii, typography, spacing, focus states, dark mode vars). Navbar/footer were restyled in the homeview commit — only change what Figma still differs on. No page files.

## Wave 2 — page agents (parallel, disjoint files)

| # | Agent | Routes | Owned files |
|---|-------|--------|-------------|
| 2a | dataset-list | `/dataset` | `views/DatasetListView.vue`, `components/dataset/DatasetFilterBar.vue`, `components/dataset/DatasetCard.vue` |
| 2b | dataset-detail + metadata | `/dataset/:slug` | `views/DatasetDetailView.vue`, `components/dataset/DatasetSummary.vue`, `DatasetTabs.vue`, `DatasetTable.vue`, `DatasetChart.vue`, `DatasetMetadata.vue`, `DatasetMetadataKegiatan.vue`, `DatasetMetadataVariabel.vue`, `DatasetMetadataIndikator.vue` |
| 2c | dashboard-list | `/dashboard` | `views/DashboardListView.vue`, `components/dashboard/DashboardCard.vue`. **Frozen:** `src/data/dashboards.ts` (card count = 3, routes unchanged) — design of the grid/card only |
| 2d | umkm-dashboard | `/dashboard/sebaran-umkm` | `views/UmkmDashboardView.vue`, `components/dashboard/UmkmMap.vue`, `UmkmList.vue`, `CategoryDistributionChart.vue`, `DashboardFilterBar.vue` |
| 2e | umkm-catalog | `/dashboard/katalog-produk-umkm` | `views/UmkmCatalogView.vue`, `components/dashboard/UmkmProductCard.vue`, `UmkmStoreCard.vue` |
| 2f | commodity-dashboard | `/dashboard/harga-komoditas` | `views/CommodityDashboardView.vue`, `components/dashboard/CommodityTrendChart.vue` |
| 2g | static-pages | `/tentang`, `/kebijakan-privasi`, `/permohonan`, `/grafik`, `/jadwal-kegiatan`, `/dashboard/data-stunting`, 404 | `views/AboutView.vue`, `views/PrivacyView.vue`, `views/NotFoundView.vue`, `views/ComingSoonView.vue` |

Dispatch 2a–2g in ONE message (parallel), each prompt self-contained: Figma link + which Figma page/frame to implement, the scope rules above, its owned-files list, the "already-updated pages as design reference" list, and the verify commands (`npm run build`, `npm run lint`, `npm run dev` + route check). Expected output per agent: list of changed files + any shared-component blocker.

Note: `/dashboard/data-stunting`, `/permohonan`, `/grafik`, `/jadwal-kegiatan` all render `ComingSoonView` — one design covers them; do not add features there.

## Wave 3 — integration (main session)

1. Collect agent reports; check for overlapping edits (should be none by ownership).
2. `npm run build` + `npm run lint` on the whole repo.
3. `npm run dev` + walk every route above; screenshot-check against Figma (needs playwright MCP fixed or manual check).
4. Fix any shared-component blockers reported by Wave 2 agents.
5. Commit per page or as one `frontend-update` commit on branch `frontend-update`.

## Out of scope

- `portaldata-api` backend — untouched.
- Any new features, new routes, new dependencies.
- Admin, home, publikasi, infografis pages.
