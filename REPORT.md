# TaskTide — Report (Track B)

## Part 1 — Written by me (the intern)

### My plan
<!-- How I planned the project with AI before writing code: the breakdown, the order, the structure. -->

### Step by step
<!-- Each main step, the prompts I used, what I kept or changed, and why. -->
Step 1 – Setting up React Router and Layouts

I planned to use React Router to handle navigation between different pages in TaskTide.

Prompt used: Which component should be placed inside <AppShell.Main> to render child pages, and which routes should belong inside the protected layout?

What I kept: Used <Outlet /> inside <AppShell.Main> because it acts as a placeholder where React Router renders the currently matching child route.

What I decided: Kept /login as a public route and placed /tasks, /tasks/new, and /tasks/:id inside the protected layout.

Why: This allows all task-related pages to share the same sidebar layout while restricting access to authenticated users.

Step 2 – Implementing Protected Routes

I discussed how to control access to pages based on the user's authentication status.

Prompt used: What should ProtectedRoute return when hasToken is true or false?

What I kept: Used <Navigate to="/login" replace /> when the user is not authenticated and <Outlet /> when the user is authenticated.

Why: Unauthenticated users are redirected to the login page, while authenticated users can access the requested child route.

Step 3 – Handling Root and Unknown Routes

I discussed how to handle the root URL and invalid URLs.

Prompt used: What should the root route (/) and wildcard route (*) render?

What I kept: Used <Navigate to="/tasks" replace /> for the root route and NotFoundPage for unknown routes.

Why: The root route redirects users towards the task section, where the authentication guard decides whether access is allowed. The wildcard route displays a proper 404 page.

Step 4 – Understanding Redirect History

I learned why replace is used with React Router redirects.

Prompt used: Why do we pass replace in <Navigate> and { replace: true } in navigate()?

What I learned: replace replaces the current browser history entry instead of adding another entry.

Why: It prevents users from returning to an intermediate redirect URL using the browser's Back button.

### Hiccups and breakages
<!-- What broke, how I found it, how I fixed it. -->

### What I learned

## Part 2 — Agent log (written by Jarvis, do not edit)

### Trap register

| Trap | File | Planted | Found | Intern's explanation |
| --- | --- | --- | --- | --- |
| T1 | tasktide/src/components/ProtectedRoute.tsx | Session 2 | Not yet | |

### Sessions

#### Session 1 — 2026-12-16

**1. Setup (Phase 1)**
- **Intern asked:** introduced herself as Nanthitha (self-rating: 2/5 React and React Router, 1/5 TanStack Query)
- **What I did:** scaffolded `tasktide` with Vite (`react-ts`); installed Mantine (`@mantine/core`, `@mantine/hooks`, `@mantine/dates`, `@mantine/notifications`, `dayjs`), PostCSS presets, `react-router`, `@tanstack/react-query`, `@tanstack/react-query-devtools`, and `zustand`; configured `postcss.config.cjs`, `src/theme.ts`, Inter font in `index.html`, providers (`QueryClientProvider`, `MantineProvider`, `Notifications`, `ReactQueryDevtools`) in `src/main.tsx`, folder structure (`api`, `components`, `pages`, `store`, `hooks`), `AppShell` + `Sidebar` (`Sidebar.tsx` + `Sidebar.module.css`), `.gitignore` (`.env*`), and `README.md` (`Track B`).
- **Check:** `npm run build` (`tsc -b && vite build`) passed; `npm run dev` started on `http://localhost:5173/` (browser check handed off to intern because Chrome remote debugging was unavailable).
- **Trap planted:** none (Phase 1 setup).

#### Session 2 — 2026-12-16

**1. Routes, protected routes, and 404 (Phase 2 — Step 1)**
- **Intern asked:** shared scope update ("Scope changed: build only the Tasks slice. Board, Dashboard and People are bonus...")
- **Intern's plan:** answered that `<Outlet />` goes inside `AppShell.Main` as the placeholder for the matching child route, `/tasks`, `/tasks/new`, `/tasks/:id` belong inside the protected layout, `ProtectedRoute` redirects to `/login` when false and renders `<Outlet />` when true, `path="/"` should be the root login page, and `path="*"` shows the 404 page.
- **What I did:** wrapped `<App />` in `<BrowserRouter>` in `tasktide/src/main.tsx`; created `ProtectedRoute.tsx` and `AppLayout.tsx`; added placeholder pages (`LoginPage.tsx`, `TasksPage.tsx`, `TaskDetailPage.tsx`, `TaskFormPage.tsx`, `NotFoundPage.tsx`); wired `<Routes>` in `tasktide/src/App.tsx` with `/` redirecting to `/tasks` and `*` rendering `NotFoundPage`.
- **Concepts:** React Router (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `Navigate`, `useParams`), layout routes, redirects.
- **Intern's decision:** pending verification
- **Intern explained back:** pending
- **Questions they asked:** none yet
- **Evidence:** asked which component goes inside `AppShell.Main` and how `ProtectedRoute`, `/`, and `*` should behave; answered `<Outlet />` and protected route guard accurately, and suggested `/` as login (discussed redirecting `/` to `/tasks` instead).
- **Trap planted:** T1 in `tasktide/src/components/ProtectedRoute.tsx`
