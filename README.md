# Life-OS

A Progressive Web App (PWA) for life management. Start with the **Task Management** module.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Data**: Dexie.js (IndexedDB) — offline-first
- **PWA**: @ducanh2912/next-pwa

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll be redirected to `/tasks`.

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production (generates PWA icons + service worker)
- `npm run start` — Start production server
- `npm run generate-icons` — Generate PWA icons (192x192, 512x512)

## Features

- **Task management**: Create, edit, delete, and complete tasks
- **Filters**: By status (To Do, In Progress, Done) and priority (Low, Medium, High)
- **Offline-first**: Tasks stored in IndexedDB; works offline
- **PWA**: Installable; add to home screen for app-like experience
- **Dark/light theme**: System preference or manual toggle

## Project Structure

```
app/
  layout.tsx        # Root layout with theme
  page.tsx          # Redirects to /tasks
  manifest.ts       # PWA manifest
  tasks/page.tsx    # Task management page
components/
  ui/               # shadcn components
  task-list.tsx     # Task list with filters
  task-item.tsx     # Individual task card
  task-form.tsx     # Add/edit task dialog
  task-filters.tsx  # Status and priority filters
lib/
  db.ts             # Dexie schema
  use-tasks.ts      # React hooks for tasks
```
