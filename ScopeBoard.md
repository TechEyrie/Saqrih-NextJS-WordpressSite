# Scopeboard

**Interactive scope negotiation for agencies that want clarity before the contract is signed.**

Scopeboard (TechEyrie Client Proposal Tool) is a shared workspace where your team and your client agree on *what* is in the project, *what* is optional, and *what* is explicitly out of scope—while price and timeline update in real time. When you are ready, you lock a version and send a polished proposal link. The client can comment, request changes, adjust optional items, sign electronically, and follow everything from a simple portal—without creating an account.

This document is written for **two audiences**:

1. **Agency owners, account managers, and clients** — told as a case study, in everyday language.
2. **Developers and operators** — how the system is built, which technologies do which jobs, and where to run it.

---

## Part 1 — A case study (illustrative): Northwind Studio × Harbor Logistics

The story below is **fiction for teaching**, but each step maps to **real screens and APIs** in this repo. A table in [Part 1B](#part-1b--what-was-verified-in-this-repository) lists the Playwright tests that exercise those steps. Run them yourself with `cd frontend && pnpm exec playwright install chromium && pnpm test:e2e` (needs MongoDB for the E2E backend on port 4100).

### The problem agencies recognize

Discovery produces a brief; someone turns it into a spreadsheet; the client negotiates in email; the signed SOW no longer matches what anyone remembers. Scopeboard replaces that loop with one **priced board**, then a **locked proposal link**.

### Week 1 — Workspace, project, and the three columns

**Maya** signs up with **email and password**, completes **onboarding** to create a workspace (organization), and starts a project such as *Harbor Website Redesign*.

The team builds a **scope board** with exactly three columns (this is fixed in the product today):

| Column | Meaning |
|--------|---------|
| **Must Have** | Committed scope; drives the main price and timeline. |
| **Nice to Have** | Optional lines; subtotals change when items move here or clients opt in on a proposal. |
| **Out of Scope** | Explicitly excluded work (can still show a price for transparency). |

Each **card** can use fixed, hourly, or per-quantity pricing, tags, Markdown descriptions (sanitized), dependencies, and project-level rules (packages, bundles, minimums, tax, timeline). **Totals and weeks are calculated on the server** when cards change.

**James** and **Priya** join as **`member`** roles via **invite links** Maya copies from Organization settings. The app **does not email invites automatically**; the team shares the link (Slack, email, etc.). Same for clients.

**Guardrails** (target rate, margin, discount warnings) appear on the board for staff only when configured in project settings; they are **not** shown on public proposals.

### Week 2 — Live negotiation (client on the board)

Harbor’s **Elena** is not anonymous on the board. She uses a **client** invite scoped to this project, **creates an account** (email + password), and lands on the board.

With permissions Maya enabled, Elena can **move cards** and **change quantities** where allowed. She **cannot** edit prices (the API returns forbidden if she tries) or see **internal notes**.

During a call, Elena moves a card from *Nice to Have* to *Must Have*. The other person’s browser **updates within a few seconds**—the product **polls** for board changes (about every 2.5 seconds), it is not a live video-style sync. Committed totals update on both sides after the next poll.

Priya leaves an **internal note** on a card; Elena does not see it. Elena **@mentions** Maya in a **card comment**; Maya gets a **notification** after the next notification poll (about every 15 seconds).

### Week 3 — Lock, send, and staff-side tracking

Maya **locks** the board. That:

- Writes an **immutable snapshot** and a **share link** (`/proposal/{shareId}`).
- Makes the board read-only until an owner/admin **unlocks** for a new round (old versions stay frozen).

From the **versions** page Maya can:

- **Send** the proposal (recipients + expiry in the send dialog). Email is delivered only if the operator configures **`EMAIL_DRIVER=resend`**; otherwise messages are stored in the database (**capture** mode) for development.
- Tap **Remind** to send a manual reminder (same email requirement).
- Enable automatic reminders on send; the backend scheduler can send on **`REMINDER_DAYS`** (default **3,7**) when **`REMINDERS_ENABLED`** and email are configured.
- Open **Insights** for **anonymous** aggregates: unique visitors, views, time on page, max scroll depth—**not** named individuals.

Optional extras at this stage (require operator setup):

- **AI proposal narrative** — needs **`OPENROUTER_API_KEY`** on the backend.
- **EUR / other presentation currency** and **translated proposal text** (`?lang=`, `?currency=`) — EUR send + Spanish view is covered by automated tests; translations need OpenRouter.

### Week 4 — Proposal link (no login)

Elena opens `/proposal/…` **without** a Scopeboard account. She can:

- Read the branded scope summary and columns from the snapshot.
- Leave **per-line** and **general** comments (name + email).
- Use the **request box** (text; **image attachment** only if **ImageKit** is configured).
- Use the **live scope builder** / add-on packs; each choice hits **`POST …/quote`** and the **server** returns new totals.
- See **What changed** when a **second locked version** exists.
- **Accept** or **request changes** — **once per version**; a second response is rejected.
- **Sign** with email code and download a **signed PDF** when the project’s **signature** setting is on or required.

### Week 5 — Portal, accept, and handoff to delivery tools

Maya creates a **client portal** link (`/portal/{token}`). Elena can see proposals, status, and guidance there (and accept from the portal in tested flows).

To push scope into **Linear** (or ClickUp, Notion, Trello), an admin connects an integration in organization settings (**token encrypted at rest**; needs **`INTEGRATIONS_ENCRYPTION_KEY`**). Export runs from locked-version actions in the app.

### Outcomes (what the product is for)

- **Agency:** one priced source of truth, frozen versions, inbox for client asks, optional PM export.
- **Client:** clear Must / Nice / Out columns, optional tuning on the proposal, comments and sign-off without learning your PM tool.

---

## Part 1B — What was verified in this repository

Each row is implemented in code and covered by an automated **Playwright** spec under `frontend/tests/e2e/` (run locally as noted above). This is the checklist used to keep the case study honest.

| Story beat | Automated test file |
|------------|---------------------|
| Sign-up, onboarding, workspace, sign-in | `auth-onboarding.spec.ts` |
| Create project, cards, dependencies, totals, filters, activity | `board-crud.spec.ts` |
| Client invite, move cards, quantity, no price edit, comments, polled sync | `board-realtime.spec.ts` |
| Member + client invites, @mentions, notifications | `invites-collab.spec.ts` |
| Guardrails staff-only, client-safe proposal | `guardrails.spec.ts` |
| Lock, unlock, re-lock, public accept, replay protection | `lock-proposal.spec.ts` |
| Send, view tracking, insights, manual remind, expiry | `delivery-tracking.spec.ts` |
| Public narrative, request changes, PDF | `proposal-public.spec.ts` |
| Accept once, second response blocked | `proposal-public.spec.ts` |
| E-sign + signed PDF | `proposal-esign.spec.ts` |
| Proposal + portal comments, internal notes, convert to request | `proposal-comments.spec.ts` |
| Request box + staff inbox | `client-requests.spec.ts` |
| Live scope builder + apply mix to board | `scope-builder.spec.ts` |
| Version diff on v2 | `version-diff.spec.ts` |
| Client portal, accept, revoke | `client-portal.spec.ts` |
| EUR send + Spanish proposal | `localization.spec.ts` |
| AI lock, narrative, PDF, templates (mock OpenRouter in E2E) | `board-ai-versions.spec.ts` |
| AI brief wizard | `client-intake.spec.ts` |
| Review before lock (optional setting) | `review-workflow.spec.ts` |
| Linear / ClickUp / Notion / Trello export (mock server in E2E) | `integrations-export.spec.ts` |
| Templates and add-on packs | `templates-addons.spec.ts`, `templates-profile.spec.ts` |
| Project settings, permissions, archive | `project-settings.spec.ts` |

**Not claimed in the case study unless configured:** real outbound email (Resend), real OpenRouter AI, real ImageKit uploads, real PM vendor APIs, or WebSocket instant sync—these are either optional services or different mechanics (polling) as described above.

---

## Part 2 — What you can do (plain language)

### If you work at the agency (signed-in team)

| You want to… | Scopeboard helps by… |
|--------------|----------------------|
| Start a new client engagement | Creating a **workspace** (organization), then **projects** with their own board, settings, and versions. |
| Build scope collaboratively | Using the **live board**: drag-and-drop cards, keyboard shortcuts, search/filters, Markdown descriptions (sanitized), dependencies with warnings. |
| Keep internal context private | **Internal notes** and guardrails visible only to staff; snapshots for clients strip sensitive fields. |
| Involve the client on the board | **Invite links** (copied by your team—the app does not mail them) and roles with client permissions (move, comment, quantity, etc.). Clients **sign in** to use the board. |
| Know the deal is priced correctly | Running all money math on the **server** in integer cents; rules for packages, bundles, thresholds, minimums, tax, and timeline. |
| Approve before lock | Optional **review workflow**: submit for approval, owner/admin approves or requests changes, then lock. |
| Send a professional proposal | **Lock** → share link, PDF, send dialog (email if Resend configured), expiry, manual remind, optional scheduled reminders, anonymous insights. |
| Handle client questions | **Requests inbox** for client asks; convert to board cards or decline; reply to proposal comments. |
| Reuse past work | **Templates** (built-in industry starters + save your own board as a template) and **add-on packs** snapshotted with versions. |
| Work in multiple languages / currencies | Presentation currency at send; optional AI **translations** per version (**OpenRouter** required). |
| Connect delivery tools | **Exports** to Linear, ClickUp, Notion, Trello (**integration key** + saved tokens). |
| Use AI carefully | **OpenRouter** (optional): scope from brief, card suggestions, narrative, translations—server-only key, validated JSON. |

### If you are the client (no account required)

| You want to… | Scopeboard helps by… |
|--------------|----------------------|
| Understand what you are buying | Opening the **proposal link**: Must Have / Nice to Have / Out of Scope, totals, timeline, branded layout. |
| Negotiate optional scope | Using the **scope builder** and add-on packs; server recalculates after each choice. |
| Ask for something missing | **Request box**; image attachments when **ImageKit** is configured. |
| Discuss details | **Comments** on lines or the whole proposal; staff can resolve or convert to internal work. |
| See what changed | **Version diff** between locked versions. |
| Sign and keep a record | **E-signature** (when enabled on the project) and **signed PDF**. |
| See everything in one place | **Client portal** link for proposals, status, and guidance. |

### What Scopeboard is not

- It does **not** collect payments or issue invoices.
- It is **not** a full CRM or project-management replacement—it **feeds** PM tools via exports.
- It does **not** offer OAuth or “Sign in with Google” for staff; teams use **email and password** managed inside the product.
- Auth does **not** depend on verification emails by default; accounts work when created (your operator may enable outbound email for proposals and portals separately).

---

## Part 3 — How a typical engagement flows

```mermaid
flowchart LR
  subgraph Agency
    A[Create workspace & project]
    B[Build scope board]
    C[Negotiate live with client]
    D[Lock version]
    E[Send proposal / PDF]
    F[Manage requests & comments]
  end
  subgraph Client
    G[Open proposal link]
    H[Comment / request / adjust options]
    I[Accept or sign]
    J[Use client portal]
  end
  A --> B --> C --> D --> E
  E --> G --> H --> I
  E --> J
  H --> F
```

1. **Onboarding** — First user creates a workspace; others join via invite link (shared manually).
2. **Board** — Scope editing; collaboration syncs by **polling** (a few seconds), not WebSockets.
3. **Lock** — Immutable snapshot + share ID; board becomes read-only.
4. **Proposal** — Public read-only experience with interactions (comments, requests, quote, sign).
5. **Versions** — Unlock, edit, lock again; history preserved; diffs between versions.
6. **Operations** — Requests inbox, notifications (polling), reminders, analytics.

---

## Part 4 — Trust, money, and privacy (for decision-makers)

**Pricing integrity** — Browsers never send “the price should be X.” Clients may only send allowed fields (e.g. quantity, column moves). All totals are recomputed on the server from your rules and integer minor units (cents, pence, etc.).

**Snapshot honesty** — What the client sees on a locked proposal comes from a **frozen snapshot**, not the live board. Internal notes, staff emails, and hidden metadata are excluded by design.

**Sessions** — Staff sign in with email and password; session cookies are set on **your** website’s domain (via the frontend proxy), which keeps login practical when the API runs on a separate host (e.g. Render + cPanel).

**Uploads** — Images go through validation and optional **ImageKit** storage; size and type limits apply.

**Rate limiting** — Public proposal actions, auth attempts (in production), and AI calls are throttled to reduce abuse.

**Integrations** — Third-party API tokens are stored **encrypted** (AES-256-GCM) in the database; only the backend can use them.

---

## Part 5 — For your technical team

### What runs where

| Piece | Role | Typical hosting |
|-------|------|------------------|
| **Frontend** (`frontend/` or `frontend-cpanel/`) | Pages, UI, browser state, proxies `/api/*` to backend | Vercel, or **cPanel Node.js** (`frontend-cpanel/` + `CPANEL-DEPLOY.md`) |
| **Backend** (`backend/`) | Auth, authorization, pricing, MongoDB, PDF, AI, email, integrations | Render, VPS, container |
| **MongoDB Atlas** | Primary database (replica set; transactions) | Atlas M0+ |
| **ImageKit** (optional) | Image CDN/uploads | ImageKit |
| **OpenRouter** (optional) | LLM API for AI features | OpenRouter |
| **Resend** (optional) | Transactional email | Resend |

### Technology map (what does which job)

| Concern | Technology | Notes |
|---------|------------|--------|
| Staff & client UI | **Next.js 15** (App Router), **React 19** | Server components + client components; marketing and app shells. |
| Styling & UX | **Tailwind CSS v4**, **Radix UI**, **Framer Motion**, **Geist** fonts | Dark mode, responsive board, reduced-motion support. |
| Client data fetching | **TanStack Query** | Caching, retries; polls board/calc ~2.5s, notifications ~15s. |
| Board drag-and-drop | **@dnd-kit** | Column moves with optimistic UI. |
| Local UI state | **Zustand** | Board interaction state. |
| Forms | **React Hook Form** + **Zod** | Client-side validation; server re-validates everything. |
| API | **Express 5** | REST under `/api/*`; Better Auth mounted before body parsers. |
| Authentication | **Better Auth** + **MongoDB adapter** | Email/password; HttpOnly cookies via frontend proxy. |
| Database | **MongoDB** official driver | Collections for projects, versions, snapshots, comments, requests, etc. |
| Pricing engine | Pure TypeScript in `backend/src/pricing/` | Deterministic; basis points; dependency warnings. |
| PDF proposals | **@react-pdf/renderer** | Server-generated; optional Inter fonts. |
| AI | **OpenRouter** HTTP API | Prompts + Zod-validated JSON outputs; server-only API key. |
| Email | **Resend** or **capture** driver | Capture logs to `email_log` in dev/E2E. |
| FX | Frankfurter-compatible **FX_API_URL** | Rates frozen on send; conversion server-side. |
| E2E tests | **Playwright** | Full client/agency flows in `frontend/tests/e2e/`. |
| Unit/integration tests | **Vitest**, **supertest**, Mongo memory replset | Backend `backend/tests/`. |

### Architecture (request path)

```
Browser
  → same-origin /api/* (and /{basePath}/api/* on cPanel subpaths)
  → Next.js (frontend or frontend-cpanel)
       middleware: session check for protected routes
       route handler or rewrite: proxy to Express
  → Express backend
       guards → Zod → services → MongoDB
       + ImageKit, PDF, OpenRouter, email, schedulers
```

- **`frontend/`** — Development and standard Next deploy; `next.config.ts` rewrites `/api` to `API_INTERNAL_URL`.
- **`frontend-cpanel/`** — Clone for **Namecheap/cPanel**: `server.js`, `next.config.js`, `basePath`, catch-all API proxy, `.htaccess`. See `frontend-cpanel/CPANEL-DEPLOY.md`.

### Repository layout (short)

- `frontend/` — Main Next app (UI only; no DB secrets in client bundles).
- `frontend-cpanel/` — cPanel-ready deploy variant (do not confuse with casual edits to both).
- `backend/` — Express API, auth, pricing, workers.
- `docs/` — Plans and specs from implementation.
- `scripts/prepare-cpanel-zip.ps1` — Build zip with `.next` + dotfiles for upload.

### Prerequisites for local development

- **Node.js 20+** and **pnpm 11**
- **MongoDB Atlas** URI with database name in the path
- `backend/.env` from `backend/.env.example` (`MONGODB_URI`, `BETTER_AUTH_SECRET`, `FRONTEND_URL`, …)
- `frontend/.env` / proxy target for API

### Quick start (developers)

```bash
# Backend
cd backend && pnpm install && cp .env.example .env
# Edit .env (Mongo URI, BETTER_AUTH_SECRET, FRONTEND_URL=http://127.0.0.1:3000)
pnpm db:setup
pnpm dev

# Frontend (new terminal)
cd frontend && pnpm install && cp .env.example .env
# API_INTERNAL_URL=http://127.0.0.1:4000
pnpm dev
```

Open `http://127.0.0.1:3000` — create account, onboarding, first project, board.

### Production deployment (summary)

| Target | Frontend | Backend |
|--------|----------|---------|
| Split cloud | `frontend/` on Vercel; set `NEXT_PUBLIC_APP_URL`, `API_INTERNAL_URL` | `backend/` on Render; `FRONTEND_URL`, `BETTER_AUTH_URL`, `MONGODB_URI` |
| cPanel subpath | Build `frontend-cpanel/` with `NEXT_BASE_PATH` + `NEXT_PUBLIC_APP_URL`; zip via `scripts/prepare-cpanel-zip.ps1` | Render or VPS; set cPanel `API_PROXY_TARGET` to API origin |

**Important for subpath hosting (e.g. `/scopeboard`):** `basePath` is set at **build time**. Client API calls must use the prefixed path (`apiUrl()` in `frontend-cpanel`). Backend `FRONTEND_URL` must include the full public path; `BETTER_AUTH_URL` is typically the origin without path.

Detailed env tables, pricing rule order, permissions matrix, and troubleshooting remain in:

- `backend/RENDER-DEPLOY.md` — API on Render
- `frontend-cpanel/CPANEL-DEPLOY.md` — Shared hosting Node app

### Pricing rules (technical summary)

- Only **Must Have** lines count toward committed subtotal; Nice to Have optional; Out of Scope excluded.
- Line types: fixed, hourly, per-quantity; package/bundle/threshold/minimum rules applied in defined order; tax on adjusted subtotal (basis points).
- Timeline rules add weeks from Must Have quantities per category.

### Permissions (technical summary)

Roles: `owner`, `admin`, `member`, `client`. Capabilities enforced in Express (`backend/src/auth/`); frontend permissions are UI hints only. Clients on the board need explicit flags (`move_cards`, `comment`, etc.). Board writes block when project is locked or archived.

---

## Part 6 — Glossary

| Term | Meaning |
|------|---------|
| **Workspace** | Your agency’s organization; members, billing context, integrations. |
| **Project** | One client engagement with settings, board, versions. |
| **Card** | A line of scope with column, pricing type, quantity, description. |
| **Lock** | Freeze scope into a version snapshot and share link. |
| **Snapshot** | Immutable JSON of scope + pricing + branding at lock time. |
| **Share link** | Public URL `/proposal/{shareId}` for clients. |
| **Portal** | Tokenized hub `/portal/{token}` for a client’s documents. |
| **Request** | Client ask (from request box or scope builder) in staff inbox. |
| **Guardrails** | Team-only pricing health warnings. |

---

## Summary

Scopeboard turns scope negotiation from a spreadsheet and email marathon into a **shared, priced board**, then into a **locked proposal**, **client feedback loop**, and optional **signature and delivery export**—with the server as the single authority on money and permissions. The case study in Part 1 is **illustrative** but aligned with **Part 1B** and the Playwright suite in `frontend/tests/e2e/`. Optional services (email, AI, uploads, PM APIs) must be configured on the backend before those parts of the story work in production.

For security disclosures, contact the repository owner privately rather than opening a public issue.

---

*Product name: Scopeboard · Repository: TechEyrie-ClientProposalTool · Built for agencies that want scope clarity before the contract is signed.*