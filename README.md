# SalesFlow CRM

**Enterprise Sales & Customer Management Dashboard**

A modern CRM dashboard inspired by HubSpot, Salesforce and Pipedrive — lead management, a
drag-and-drop sales pipeline, deal tracking, analytics, calendar scheduling and a full
responsive SaaS UI.

Built as a **zero-dependency static site**: no build step, no npm install, no API keys.
Open `index.html` and the whole product is there.

---

## Run it

```bash
# any one of these
open index.html                 # macOS — just double-click works too
python3 -m http.server 8000     # http://localhost:8000
npx serve .
```

Deploy by dropping the folder on Vercel, Netlify or GitHub Pages. Nothing to configure.

---

## What's inside

**Ten pages**, all wired to the same in-memory store:

| Page | What it does |
| --- | --- |
| Dashboard | 4 animated KPI cards, revenue trend, lead-source donut, pipeline bar chart, AI insight card, recent leads, today's tasks, activity timeline |
| Leads | Search, status/source/owner filters, sortable columns, pagination, bulk select + bulk actions, add-lead modal, detail drawer, CSV export |
| Customers | Account cards with revenue and health, full profile drawer with contact block, open deals and activity timeline |
| Deals | Forecast KPIs (total, weighted, average size, cycle length), filterable table with probability bars, deal drawer with stage switcher, attachments and activity feed |
| Pipeline | 7-column Kanban with real drag-and-drop, live column counts and stage totals, toast on every move, **keyboard-movable cards** (focus a card, press ← / →) |
| Tasks | Open / Completed / All tabs, priority chips, complete and delete, add-task modal |
| Calendar | Month, Week and Agenda views, month navigation, colour-coded event types, event detail modal, add-event modal |
| Reports | Revenue, conversion, won deals and growth metrics, team performance bars, quota attainment table, CSV export and print-to-PDF |
| Notifications | Unread highlighting, mark one / mark all read, live badge on the bell |
| Settings | Profile, Team, Permissions, Notifications, Appearance, Security — with working theme switch, live accent-colour picker and real toggles |

**Cross-cutting features**

- **Command palette** — `Ctrl/⌘ + K` searches pages, actions, leads, customers and deals
- **Dark and light themes** — dark is the default, switch from the topbar or Settings → Appearance
- **URL state** — filters persist in the hash: `#/leads?status=New&source=Website`
- **CSV export** — leads, customers, deals, pipeline and reports produce real downloads
- **Loading skeletons**, **empty states** and confirmation **toasts** throughout
- **Accessibility** — skip link, visible focus rings, ARIA roles on dialogs/tabs/switches,
  focus trapping in modals and drawers, `Esc` to close, scoped table headers, labelled controls,
  `prefers-reduced-motion` respected
- **Responsive** — sidebar collapses to a drawer, tables reflow into cards, Kanban scrolls
  horizontally, calendar falls back to agenda

---

## Structure

```
salesflow-crm/
├── index.html              app shell: sidebar, topbar, overlay roots
├── assets/
│   ├── css/styles.css      design tokens + every component
│   └── js/
│       ├── data.js         mock dataset — swap for API responses
│       └── app.js          router, views, charts, drag & drop, overlays
└── README.md
```

`app.js` is organised top to bottom: icons → state → helpers → charts → one function per page →
overlays → actions → router → boot. Each page is a pure function returning an HTML string, so
`render()` is the only thing that touches the DOM.

---

## Design system

Tokens live at the top of `styles.css` and are the single source of truth.

| Token | Dark | Purpose |
| --- | --- | --- |
| `--bg` | `#0B1020` | Page background |
| `--surface` | `#121826` | Sidebar, table headers, overlays |
| `--card` | `#1B2435` | Cards, inputs, buttons |
| `--primary` | `#5B8CFF` | Primary actions, focus, charts |
| `--success` | `#22C55E` | Won, qualified, positive delta |
| `--warning` | `#F59E0B` | Follow-ups, medium priority |
| `--danger` | `#EF4444` | Lost, overdue, destructive |
| `--text` | `#E5E7EB` | Body text |
| `--muted` | `#94A3B8` | Secondary text |

Geometry: 16px radius, 24px card padding, 24px section gap, 16px grid gap.
Type (Inter): page title 32/700 · section title 20/600 · card title 14/500 · body 14/400 · caption 12/400.

Charts are hand-built SVG — no charting library — so they inherit theme variables and restyle
instantly when the theme or accent changes.

---

## Swapping in a real backend

Everything reads from `store` in `app.js`, which is seeded from `data.js`. To go live:

1. Replace the arrays in `data.js` with `fetch()` calls.
2. In each `act.*` handler, send the mutation to your API before calling `render()`.
3. Leave the view functions untouched — they only read from `store`.

The same page functions port cleanly to Next.js + shadcn/ui if you want the framework version:
each view becomes a route component, `store` becomes TanStack Query, and the SVG charts become
Recharts.

---

## Browser support

Modern evergreen browsers. Uses CSS custom properties, `mask-image`, `color-mix()`,
`backdrop-filter` and the HTML5 drag-and-drop API.

---

MIT licensed. Mock data is fictional.
