# Employee Manager — React Performance Demo

A React + TypeScript + Vite Employee Management Dashboard built **intentionally
without any React performance optimizations**, for a live conference demo on
*"Optimizing React Applications using DevTools and AI."*

The app is functionally correct, type-safe, accessible, and secure. The
**only** problems are missing performance optimizations, left in place on
purpose so they can be diagnosed live with React DevTools / Chrome
Performance and then fixed by an AI assistant.

## Getting started

```bash
npm install
npm run dev
```

Data comes live from [dummyjson.com/users](https://dummyjson.com/users); the
base ~208 users are duplicated (with re-numbered ids) up to 500 employees.

## Pages

| Route | Purpose |
|---|---|
| `/` (Dashboard) | Stat cards, live search, recent employees, two small charts |
| `/employees` | **Main demo page.** Search, department filter, sort, 500 employee cards |
| `/analytics` | Five chart components over the full 500-row dataset |
| `/reports` | Department subtotal table + full 500-row report table |
| `/settings` | Simple preferences form |

## Where each intentional problem lives

| # | Problem | Where | What you'll see |
|---|---|---|---|
| 1 | No `React.memo` | [`EmployeeCard.tsx`](src/components/employee/EmployeeCard.tsx) | Every card re-renders (and logs) whenever `Employees` re-renders for *any* reason — typing, sorting, even the unrelated scroll indicator ticking |
| 2 | No `useMemo` | [`compute.ts`](src/utils/compute.ts) (`filterEmployees`, `sortEmployees`, `calculateStatistics`, chart data builders, `generateReportRows`) | Filtering/sorting/statistics/report generation re-run in full on every render, each with an artificial busy-work pass so it shows up clearly in the profiler |
| 3 | No `useCallback` | [`Employees.tsx`](src/pages/Employees.tsx) | `onView`/`onEdit` are defined inline in JSX on every render, so every `EmployeeCard` gets new prop references even if memoized |
| 4 | No debounce | [`SearchBar.tsx`](src/components/employee/SearchBar.tsx) | Every keystroke fires a live request to `dummyjson.com/users/search` — Network tab shows one request per character |
| 5 | No throttle | [`Layout.tsx`](src/components/layout/Layout.tsx) | A raw `scroll` listener calls `setState` on every event, forcing the whole routed subtree to re-render continuously while scrolling |
| 6 | No lazy loading | [`App.tsx`](src/App.tsx) | All five pages (including the chart-heavy Analytics and Reports) are imported eagerly — no `React.lazy`/`Suspense` anywhere |
| 7 | No virtualization | [`Employees.tsx`](src/pages/Employees.tsx) | All ~500 `EmployeeCard`s mount and render simultaneously — no `react-window`/`react-virtualized` |

Helpful `console.log` lines are sprinkled throughout (`EmployeeCard render`,
`Filtering employees...`, `Sorting employees...`, `Scroll event`, `API
request`, etc.) purely to make the unnecessary work visible during the demo —
they're not part of the "fix list."

## Demo script

1. **React DevTools Profiler** — record a profile while typing in the
   Employees search box. Show the flamegraph/ranked view: hundreds of
   `EmployeeCard` renders for a single keystroke.
2. **Chrome Performance tab** — record while scrolling the Employees page.
   Show long tasks and main-thread time attributable to `sortEmployees` /
   `filterEmployees` / card renders firing on every scroll tick.
3. **Network tab** — type a multi-character search term and count the
   requests (one per keystroke, no debounce).
4. **Network tab, initial load** — reload and show the single large JS
   bundle (`npm run build` reports it, and `vite build`'s chunk-size warning
   calls it out directly) containing Analytics/Reports code that hasn't
   even been visited yet.
5. Hand the codebase to an AI assistant and ask it to optimize — it should
   independently discover and propose the fixes below.

## Expected AI Performance Recommendations

*(Not implemented on purpose — these are the fixes an AI assistant should
identify from profiling and code review.)*

- React.memo
- useMemo
- useCallback
- Debounce
- Throttle
- React.lazy
- List Virtualization
