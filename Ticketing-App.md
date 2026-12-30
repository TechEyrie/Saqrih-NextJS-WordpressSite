# Saqrih — client work, projects, tasks and tickets in one place

Saqrih is a work system for teams who serve clients: a studio, consultancy, or in-house group that juggles **clients → projects → deliverables → day-to-day tasks and support tickets**. Your team works in the main app; each client gets a **branded portal** that shows only their work. Nothing is sent by email inside the product—invites, password resets, and updates are **links you share** and **messages inside the app**.

This document has three layers on purpose:

1. **Case study** — for owners, project managers, and clients who will *use* the product (non-technical).
2. **Feature map** — what exists in the app, screen by screen, in plain language.
3. **Technical guide** — how it is built, configured, and deployed.

Everything in sections 1–2 describes behaviour that is **implemented in this repository** and exposed in the running app (`client` + `server`). Optional capabilities (AI assistant, image uploads, browser push) are called out clearly when they depend on server keys.

---

## Part 1 — Case study: a week with Saqrih

### The situation

Imagine a small digital agency, **Saqrih Studio**, with a handful of people and several active clients. Work arrives by message, call, and form submissions. Some jobs are multi-month projects with clear deliverables; others are quick fixes that should be tracked like support tickets. The team needs:

- One place to see **what is overdue**, **who owns what**, and **which clients need attention**.
- A way for clients to **raise requests** and **see progress** without sitting in the internal task board.
- History that auditors and managers can trust: **who changed what**, and **how much time** went where.

Saqrih is built for that pattern. It is not a generic “chat app” and it does not replace your email provider—it **organises work** and gives clients a front door.

### Who uses what

| Role | What they see | Typical jobs |
|------|----------------|--------------|
| **Owner** | Full workspace; billing-related limits (e.g. workspace count); danger-zone actions | Sets up the workspace, brand, invites admins |
| **Admin** | Same as owner for day-to-day management | People, settings, automations, intake forms |
| **Member** | All clients and internal work | Tasks, tickets, triage, time logging |
| **Client** | **Portal only**—their requests, projects, deliverables | Submit requests, reply, approve completed work |

One person can belong to **multiple workspaces** (for example their own company plus a client’s invited workspace). The app remembers which workspace is active and only loads that organisation’s data.

### Monday morning — the internal team

**Nadia** (member) opens **Overview**. She sees:

- A greeting and counts: open tasks, open tickets, active projects, overdue items.
- **My day** — items assigned to her that matter today.
- **At-risk clients** — clients where work is slipping (driven by live project/item data).
- **Agent approvals** (if scheduled agents are enabled) — proposed changes waiting for an owner or admin to accept or reject.
- A shortcut to ask the **assistant**: *“What changed since yesterday?”* (when AI is configured on the server).
- A **What’s new** card the first time, pointing at everyday tools: quick add, triage, command bar, timer, and similar.

She checks **Triage** for tickets: one item at a time, keyboard-friendly—change priority, assign someone, reply with a comment, move to the next. The queue respects priority and due dates.

On **Tasks**, she switches between **list** and **board**, filters by project or assignee, uses **saved views**, drags cards on the board to change status, selects many rows for a **bulk** status or assignee change (with **undo** where supported), exports **CSV** with current filters, and uses **quick add** (typed or microphone) to draft a new task before saving.

On **Tickets**, the same patterns apply for client-facing support work, plus **voice memo** (when AI is on): paste or record notes from a call; the assistant proposes tasks or tickets from the text.

**Calendar** shows due dates across tasks, tickets, and project milestones—with **timeline** and **capacity** views so the team can see load per person over the coming weeks.

**Timesheets** and the **timer** in the top bar connect to the same time entries logged on tasks and tickets (minutes per item, exportable from **Reports**).

### Tuesday — the client’s experience

**Omar** (client role) logs in and lands in the **portal**, not the internal sidebar.

- He sees open **requests**, **projects**, and how many **deliverables** are done.
- **Ask for something** opens a new request (ticket) tied to his company.
- **Recent work** lists his latest requests; he opens one to read the thread, add comments, and—when the team marks work complete—**approve** it so there is a clear record on both sides.
- **Portal Ask** lets him type questions; answers are grounded in **his** visible data (and use AI only when the server has assistant keys configured).

He never sees other clients, internal tasks, or staff-only reports.

### Wednesday — onboarding people and sharing links

**Leila** (admin) goes to **People**:

- Invites a new member or client by link (`/join/[token]` flow).
- Handles **password reset requests**: the user asks on the login page; an admin generates a one-time **reset link** and sends it outside the app (message or call—there is no outbound email).

On a **client record**, she can create a **guest share link**—a read-only branded page (`/share/[token]`) for stakeholders who do not need a login. They see project status, deliverables, recent requests, and can use a small **Ask** box limited to that page’s data.

In **Settings → Templates & intake**, she publishes a **public intake form** (`/intake/[workspace]/[form]`). Anyone with the link can submit a request without an account; submissions create real work in the workspace.

### Thursday — reporting and automation

**Reports** gives managers:

- A **command center** snapshot for the last 7, 30, or 90 days.
- **Brief me** — a one-click status brief from live numbers (uses AI when available, otherwise a data-only brief), with copy, print, and saved briefs.
- Work-in-progress breakdowns, workload per person, work per client, overdue lists.
- **CSV export** for overdue items and logged time.

In **Settings → Automations & agents**, admins define rules: when something is created, status changes, SLA breaches, and so on—then set status, assign people, add comments, notify assignees, or call a **webhook**. Separately, **scheduled agents** inspect the workspace and leave **proposals** on Overview; nothing applies until a human approves.

### What Saqrih deliberately does *not* do

- **No transactional email** — no invite emails, no “you have a notification” mail. Notifications appear **in the app** (bell menu); you share links manually.
- **No custom roles** — only owner, admin, member, client.
- **No unlimited workspaces per owner** — an owner can create up to **five** workspaces they own (being a member elsewhere does not count).

Knowing this upfront prevents surprises in a case-study rollout.

### Optional capabilities (same product, need server setup)

| Capability | What users see when it is off | What turns it on |
|------------|-------------------------------|------------------|
| **Assistant** (Ask panel, command bar AI, voice extract, copilot on items, portal ask, daily brief AI) | Ask UI hidden or plain-language “not configured” | `OPENROUTER_API_KEY` on the API |
| **Image attachments** in comments | Upload errors or feature disabled | ImageKit keys on the API |
| **Browser push** | Toggle in settings does nothing useful | VAPID keys (+ optional web-push setup) on the API |

Core work—clients, projects, tasks, tickets, portal, reports without AI, time tracking, automations, intake, share links—runs on **MongoDB + JWT auth** alone.

---

## Part 2 — Feature map (what is in the app)

### Staff navigation (sidebar)

| Area | Path | What you can do there |
|------|------|------------------------|
| Overview | `/overview` | Dashboard, my day, at-risk clients, agent approvals, activity peek, stats links |
| Clients | `/clients`, `/clients/[id]` | Client list; profile with contacts, notes, projects, portal users, guest link |
| Projects | `/projects`, `/projects/[id]` | Project status, lead, dates, deliverables |
| Tasks | `/tasks`, `/tasks/[id]` | List/board, filters, saved views, bulk actions, CSV, quick add, AI bulk assist (if AI on) |
| Tickets | `/tickets`, `/tickets/[id]` | Queue-style work for clients; voice memo intake (if AI on) |
| Triage | `/triage` | Focus mode through open tickets or tasks |
| Calendar | `/calendar` | Calendar, timeline, capacity |
| Timesheets | `/timesheets` | Review and edit logged time |
| People | `/people` | Members, invites, roles, password-reset queue |
| Reports | `/reports` | Metrics, briefs, exports |
| Settings | `/settings` | Workspace brand, SLA/capacity, automations, agents, templates, intake, API keys, account, danger zone |

**Global tools** (available while browsing):

- **Ctrl+K / ⌘K** — search work, clients, projects, people; jump to pages; run assistant commands; undo some bulk operations.
- **Assistant panel** — conversational help and safe workspace actions (with undo on supported changes).
- **Timer** — start/stop time against an item.
- **Notifications** — in-app feed.
- **Live status** — connection to real-time updates (SSE) so lists refresh when teammates change data.
- **Light / dark theme** — respects system preference and reduced motion.

### Client portal

| Area | Path | Purpose |
|------|------|---------|
| Home | `/portal` | Summary, new request, portal ask, recent requests |
| Projects | `/portal/projects` | Their projects and deliverable progress |
| Requests | `/portal/requests`, `/portal/requests/[id]` | Ticket list and conversation; approve when resolved |

Client accounts are **redirected away** from staff routes automatically.

### Public pages (no login)

| Area | Path | Purpose |
|------|------|---------|
| Intake | `/intake/[workspace]/[form]` | Submit a form configured in Settings |
| Share | `/share/[token]` | Read-only client snapshot + ask box |
| Join | `/join/[token]` | Accept invite |
| Reset password | `/reset/[token]` | Complete password reset |
| Auth | `/login`, `/signup` | Sign in; sign up creates first workspace |
| Offline | `/offline` | PWA offline fallback when installed |

### Work item details (tasks and tickets)

On an item page you get: status/priority/assignee/dates, project and client linkage, **comments** with **@mentions**, **attachments** (images via ImageKit when configured), **logged time**, activity relevant to that item, and **copilot** suggestions on that item when AI is enabled.

### Settings tabs (staff)

- **Workspace** — name, logo, support email, assistant monthly limit, SLA/capacity defaults, push toggle.
- **Automations & agents** — rule builder + scheduled agents with approval queue on Overview.
- **Templates & intake** — reusable item templates and public forms.
- **Your account** — profile and theme.
- **API keys** — create/revoke keys for scripts (`Authorization: Bearer …`).
- **Danger zone** — leave or delete workspace (with confirmation).

---

## Part 3 — Technical documentation

### Repository layout

```
TechEyrie-TicketingSystem/
  client/          Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
  server/          Express, TypeScript, Mongoose, Zod validation
  frontend-cpanel/ Optional cPanel Node.js deploy clone (see frontend-cpanel/CPANEL-DEPLOY.md)
  frontend-react/  Optional static cPanel export (see DEPLOYMENT-GUIDE.md)
```

Two applications, two `package.json` files, two environment files. There is no shared npm package between them; the contract is the HTTP API.

### Technology choices (what does each job)

| Layer | Technology | Role |
|-------|------------|------|
| UI | **Next.js 15**, **React 19** | Pages, routing, SSR/static where configured |
| Styling & motion | **Tailwind CSS v4**, **Framer Motion** | Design tokens in `globals.css`; motion respects `prefers-reduced-motion` |
| Client data | **TanStack Query** | Fetch, cache, invalidate on live events |
| API | **Express** | REST JSON under `/api` |
| Data | **MongoDB Atlas** via **Mongoose** | Multi-tenant documents keyed by `workspaceId` |
| Validation | **Zod** | Env and request bodies |
| Auth | **JWT** in **httpOnly** cookie `saqrih_session` | No token in `localStorage` |
| Workspace scope | Header `x-workspace-id` | One login, many workspaces |
| Live updates | **SSE** `GET /api/events` | Refreshes queries after changes |
| Images | **ImageKit** (direct browser upload) | Short-lived upload auth from API; private key never in browser |
| AI | **OpenRouter** from server only | Assistant tools enforce workspace + role |
| Passwords | **scrypt** (Node) | Hashed at rest |
| API keys & invite tokens | Stored hashed | Plain text shown once at creation |

Tasks and tickets share one **`Item`** model with a `type` field so search, filters, exports, and automations stay consistent.

### Security model (short)

- Every document carries `workspaceId`. Client-visible rows also carry `clientId`; portal and client-role queries filter on it.
- Assistant **tools** run as the calling user; the model cannot escape workspace boundaries coded in tool handlers.
- CORS uses `CLIENT_ORIGIN` on the API. Production cookies use `Secure` and `SameSite=None` when the API and site are on different origins unless you use a same-origin proxy (see `frontend-cpanel`).

### API surface (grouped)

Mounted under `/api` on the server (`server/src/routes/index.ts`):

- **Health & public** — `health`, `public` (intake + share payloads), SSE `events`
- **Auth & people** — signup, login, logout, me, password, invites, members, people, password-resets
- **CRM & delivery** — workspaces, clients, projects, deliverables
- **Work** — items (CRUD, bulk), comments, attachments, time, timer, timesheets
- **Portal** — client-scoped lists and approve
- **Insight** — reports, analytics summary, calendar, capacity, export CSV, briefs
- **Ops** — notifications, activity, uploads, keys, automations, templates, intake-forms, agents, push, search, assistant (chat, copilot, voice, command bar), power routes

### Environment variables

**`server/.env`** (see `server/.env.example` and `ENV-SETUP.md`):

| Key | Purpose |
|-----|---------|
| `PORT` / `API_PORT` | API port (default **4100**) |
| `HOST` | Bind address (**0.0.0.0** on cloud hosts) |
| `CLIENT_ORIGIN` | Allowed browser origin for CORS |
| `MONGODB_URI` | Atlas connection string |
| `JWT_SECRET` | Session signing (32+ chars) |
| `IMAGEKIT_*` | Image uploads |
| `OPENROUTER_API_KEY` / `OPENROUTER_MODEL` | Assistant |
| `VAPID_*` | Web push (optional) |

**`client/.env.local`** (local dev):

| Key | Purpose |
|-----|---------|
| `NEXT_PUBLIC_API_URL` | Express origin (default `http://localhost:4100`) |

`NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` appears in examples but **upload endpoints are returned by the API**; ImageKit keys live on the server.

Run `npm run env:check` in `server/` to see which features are on or off.

### Local development

Requirements: **Node 20+**, **npm 10+**, MongoDB Atlas.

```bash
# Terminal 1 — API
cd server
npm install
cp .env.example .env
npm run env:check
npm run dev          # http://localhost:4100/api/health

# Terminal 2 — web app
cd client
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

Open `http://localhost:3000/signup` to create an owner and first workspace.

**Demo data (optional):**

```bash
cd server
npm run seed
# or: npm run seed -- --reset
```

Seed output includes owner, member, and client portal logins.

### npm scripts

**Server:** `dev`, `build`, `start`, `typecheck`, `env:check`, `seed`, `test`

**Client:** `dev`, `build`, `start`, `typecheck`, `lint`, `test`, `build:static`, `package:cpanel` (static hosting package)

### Deployment pointers

| Target | Document |
|--------|----------|
| Static files on cPanel (`public_html/...`) | `DEPLOYMENT-GUIDE.md` |
| Node.js app on cPanel (LiteSpeed + `server.js`) | `frontend-cpanel/CPANEL-DEPLOY.md` |
| Env reference for production | `ENV-SETUP.md` |

### Design rules (for contributors)

- One yellow accent; green/orange/red carry meaning (done / risk / overdue).
- Tokens in `client/app/globals.css`—avoid raw hex in components.
- User-facing errors: plain language, next step included.
- Destructive actions: name what is lost; type-to-confirm where implemented.

### Limits worth knowing (technical)

- MongoDB Atlas free tier: **500 collections per cluster**; this app uses **15** models—plan capacity accordingly.
- Assistant: per-workspace monthly cap in Settings; server may retry once on 429/5xx/timeout/empty model response.
- Workspace ownership cap: **5** owned workspaces per user.

---

## Quick answers

**Is this the same as “TechEyrie Ticketing”?**  
Yes—this repo is the Saqrih ticketing / client-work product (folder name *TechEyrie-TicketingSystem*).

**Can clients use the internal task board?**  
No. Client role is portal-only.

**Does it send email?**  
No. Use links and in-app notifications.

**Where do I start as a non-technical reader?**  
Part 1 (case study), then the feature map table for your role (staff vs client).

**Where do I start as a developer?**  
Part 3, then `server/src/routes/index.ts` and `client/components/app-shell.tsx` for navigation truth.

---

*Document aligned to the codebase in this repository. If a screen or route is not listed here, it is not part of the documented product surface.*