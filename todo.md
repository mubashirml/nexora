# ZaRion Academic MVP TODO

- [x] Define database schema for tasks, goals, and chat messages in `drizzle/schema.ts` and apply migration
- [x] Implement query helpers in `server/db.ts` for tasks and goals
- [x] Implement tRPC routers for tasks, goals, and AI mentor in `server/routers.ts`
- [x] Build Dashboard layout with sidebar navigation (Overview, Tasks, Goals, AI Mentor)
- [x] Build Overview dashboard page with stats, active tasks, goal progress summary, and quick actions
- [x] Build Task Management module with CRUD, filters (Pending, Completed, Overdue), and validation
- [x] Build Goal Tracking module with numerical progress sliders (0-100%), target dates, and visual progress bars
- [x] Build Google Gemini AI Mentor chat interface with context retrieval (tasks & goals) and markdown streaming
- [x] Apply premium gradient background styling (deep violet to vibrant teal), typography, and polished UI
- [x] Build premium landing page with feature highlights and authentication
- [ ] Verify functionality and write unit tests with Vitest
- [x] Fix 404 error on root route /?from_webdev=1 — ensure landing page loads correctly
- [x] Update application branding from ZaRion to NEXORA throughout UI (landing page, dashboard, navigation, titles)
