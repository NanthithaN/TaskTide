# TaskTide — Report (Track B)

## Part 1 — Written by me (the intern)

### My plan
<!-- How I planned the project with AI before writing code: the breakdown, the order, the structure. -->

### Step by step
<!-- Each main step, the prompts I used, what I kept or changed, and why. -->

### Hiccups and breakages
<!-- What broke, how I found it, how I fixed it. -->

### What I learned

## Part 2 — Agent log (written by Jarvis, do not edit)

### Trap register

| Trap | File | Planted | Found | Intern's explanation |
| --- | --- | --- | --- | --- |

### Sessions

#### Session 1 — 2026-12-16

**1. Setup (Phase 1)**
- **Intern asked:** introduced herself as Nanthitha (self-rating: 2/5 React and React Router, 1/5 TanStack Query)
- **What I did:** scaffolded `tasktide` with Vite (`react-ts`); installed Mantine (`@mantine/core`, `@mantine/hooks`, `@mantine/dates`, `@mantine/notifications`, `dayjs`), PostCSS presets, `react-router`, `@tanstack/react-query`, `@tanstack/react-query-devtools`, and `zustand`; configured `postcss.config.cjs`, `src/theme.ts`, Inter font in `index.html`, providers (`QueryClientProvider`, `MantineProvider`, `Notifications`, `ReactQueryDevtools`) in `src/main.tsx`, folder structure (`api`, `components`, `pages`, `store`, `hooks`), `AppShell` + `Sidebar` (`Sidebar.tsx` + `Sidebar.module.css`), `.gitignore` (`.env*`), and `README.md` (`Track B`).
- **Check:** `npm run build` (`tsc -b && vite build`) passed; `npm run dev` started on `http://localhost:5173/` (browser check handed off to intern because Chrome remote debugging was unavailable).
- **Trap planted:** none (Phase 1 setup).
