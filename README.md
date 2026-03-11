# Analytix — React Analytics Dashboard

A professional analytics dashboard built with React, TypeScript, Tailwind CSS v4, and Recharts. Showcases business metrics with interactive charts, responsive design, and a dark/light mode toggle.

## Screenshot Description

The dashboard features a collapsible left sidebar with an "Analytix" logo and four nav items (Dashboard, Analytics, Reports, Settings). The main area has:

- **Header** — search bar, theme toggle (sun/moon), notification bell with badge, and a user profile dropdown (Alex Johnson)
- **4 KPI cards** — Total Revenue ($91,200 +14.8%), Active Users (24,531 +8.2%), Total Orders (3,842 +5.4%), Growth Rate (18.6% -2.1%)
- **Revenue Line Chart** — 12-month actual vs target trend in indigo/violet
- **Category Bar Chart** — Sales vs returns across 6 product categories
- **Traffic Pie Chart** — Donut chart with legend showing 5 traffic sources
- **Transactions Table** — 8 recent orders with customer avatars, status badges (Completed / Pending / Failed)

All components switch cleanly between light (white/gray-50) and dark (gray-900/gray-950) themes.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 5 | Type safety |
| Vite | 6 | Build tool / dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Recharts | 2 | Chart library |
| Lucide React | latest | Icon set |

## Project Structure

```
src/
├── components/
│   ├── Charts/
│   │   ├── RevenueLineChart.tsx   # 12-month revenue vs target
│   │   ├── CategoryBarChart.tsx   # Top categories sales/returns
│   │   └── TrafficPieChart.tsx    # Traffic source distribution
│   ├── Dashboard.tsx              # Main page layout
│   ├── Header.tsx                 # Top nav bar
│   ├── KPICard.tsx                # Metric card component
│   ├── Sidebar.tsx                # Collapsible side navigation
│   └── TransactionsTable.tsx      # Recent orders table
├── data/
│   └── mockData.ts                # All sample data (no APIs)
├── hooks/
│   └── useTheme.ts                # Dark/light mode with localStorage
├── App.tsx
├── main.tsx
└── index.css                      # Tailwind v4 import
```

## Setup & Running

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Features

- **Responsive** — mobile-first, sidebar collapses on small screens with an overlay
- **Dark / Light mode** — toggle in the header, persisted in `localStorage`
- **Collapsible sidebar** — icon-only mode on desktop via the Collapse button
- **Profile dropdown** — avatar, name, email, and action links
- **Notification dropdown** — unread badge with sample notifications
- **Interactive charts** — custom tooltips on hover, smooth animations
- **Status badges** — color-coded Completed / Pending / Failed pill badges

## No External API Keys Required

All data is generated in `src/data/mockData.ts`.
