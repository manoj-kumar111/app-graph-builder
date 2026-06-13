# App Graph Builder

A responsive service graph visualizer built with React, ReactFlow, TanStack Query, and Zustand. Closely matches the provided screenshot with a dark-mode, premium design.

---

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start development server (MSW mocks load automatically)
npm run dev

# 3. Open http://localhost:5173
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server with MSW mock API |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across all .ts/.tsx files |
| `npm run typecheck` | Run tsc --noEmit (strict type checking) |
| `npm run format` | Format source files with Prettier |

---

## Tech Stack

| Library | Version | Purpose |
|---------|---------|---------|
| React + Vite | 19 / 8 | Core UI + build |
| TypeScript | 6 (`strict: true`) | Type safety |
| @xyflow/react | 12 | Graph canvas |
| shadcn/ui (custom) | — | Design system components |
| TanStack Query | 5 | Server state & caching |
| Zustand | 5 | Client UI state |
| MSW | 2 | Mock API layer |
| Tailwind CSS | 3 | Utility styling |

---

## Features Implemented

### Layout
- **Top Bar** — Brand logo, app breadcrumb, error simulation toggle, share/theme actions
- **Left Rail** — Icon navigation with Radix tooltips
- **Right Panel** — App selector (with search) + Node Inspector; hidden on mobile
- **Dotted Canvas** — ReactFlow with `BackgroundVariant.Dots`

### ReactFlow
- **4 nodes, 4 edges** by default for the main app
- Node interactions: **drag**, **click to select**, **Delete/Backspace to remove**, zoom/pan
- **Fit View** button + `F` keyboard shortcut
- **Add Node** modal — choose label + type (Service / Database / Gateway) — bonus feature

### Node Inspector
- **Status Pill** — Healthy (green), Degraded (amber), Down (red) with icons
- **Tabs** — Config and Runtime (Zustand persists active tab)
- **Synced slider + numeric input** — CPU slider and number input stay in sync in both directions; value is persisted to node data
- Editable **node name**, **description**, **region**, **status**
- Runtime tab: Memory/Disk sliders, Cost field, info grid

### TanStack Query
- `GET /api/apps` — Returns 5 apps, 600ms latency
- `GET /api/apps/:appId/graph` — Returns per-app graph, 800ms latency
- **Loading state** — 4-skeleton grid
- **Error state** — Full error UI with Retry button
- **Toggle** — "Simulate Error" button in top bar (hits `POST /api/toggle-error`)
- **Caching** — stale time: 5min for apps, 2min for graphs

### Zustand
- `selectedAppId` — active app driving graph refetch
- `selectedNodeId` — drives inspector visibility
- `isMobilePanelOpen` — controls mobile slide-over drawer
- `activeInspectorTab` — persists Config/Runtime tab across node changes
- `simulateError` — mirrors MSW error flag in UI

### Responsive
- Below `lg` breakpoint: right panel hides, top-bar button opens a Radix Dialog slide-over drawer

---

## Key Decisions

1. **Node state lifted to App** — Canvas nodes are lifted to `App.tsx` so the inspector always reads live (edited) data, not stale API responses. This avoids a reset-on-render bug.

2. **`updateNodeData` via `window.__updateNodeData`** — A global reference avoids prop-drilling from the canvas all the way into the inspector tabs, while keeping Zustand focused on UI-only state (not ReactFlow internal state).

3. **MSW over setTimeout mocks** — MSW gives HTTP-level interception so fetch calls look identical between dev and production. The error toggle uses a server-side flag in `handlers.ts`.

4. **No shadcn/ui CLI** — Components are implemented from scratch using the same Radix primitives + CVA pattern that shadcn uses, to avoid CLI setup complexity.

5. **TypeScript strict** — All components use strict types, no `any`. Node data is typed via `ServiceNodeData extends Record<string, unknown>` as required by xyflow's node generic constraint.

---

## Known Limitations

- **MiniMap overlap** — On smaller viewports the MiniMap overlaps node cards. This is a ReactFlow default positioning behavior.
- **No undo/redo** — Deleting a node is permanent within the session. Page refresh re-fetches original graph.
- **Error toggle is global** — The MSW error flag applies to both `/api/apps` and `/api/apps/:appId/graph`.

---

## Bonus Features Implemented

- ✅ **Add Node** button with modal (label + type selection)
- ✅ **Node types** — Service, Database, Gateway with different icons
- ✅ **Inspector edits persisted to ReactFlow node data** — slider, name, description, status all update the live node
- ✅ **Keyboard shortcuts** — `F` to fit view, `Delete`/`Backspace` to remove selected node
