# AGENTS.md

## Commands
- Dev server: `npm run dev`
- Build & Typecheck: `npm run build` (runs `vue-tsc -b && vite build`)
- Preview build: `npm run preview`

## Tech Stack
- Vue 3 (`<script setup>` SFCs) + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Router: Vue Router (`src/router`)
- Charts: ECharts / `vue-echarts`
- Maps: Leaflet (`leaflet`, `@types/leaflet`)
- Export tools: `xlsx`, `jspdf`, `jspdf-autotable`
- HTTP: Axios (`src/api`)

## Architecture & Layout
- `@/*` aliases to `src/`
- Entrypoints: `src/main.ts`, `src/App.vue`, `src/router/index.ts`
- Directories:
  - `src/views/`: Page/route components
  - `src/components/`: Reusable UI components
  - `src/composables/`: Vue composition functions
  - `src/api/`: API integration and endpoints
  - `src/adapters/`: Data adapters/transforms
  - `src/data/`: Static or mock data definitions
  - `src/types/`: TypeScript type definitions
  - `src/utils/`: Helper utilities
