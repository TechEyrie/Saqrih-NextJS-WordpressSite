# Eyrie Canvas

**Visual review for real websites — one link, feedback exactly where it belongs.**

Paste a URL (or a screenshot), share a single review link, and let clients and teammates point at the page, leave notes, approve work, and track what still needs fixing — without email chains, loose screenshots, or “see the third bullet in my PDF.”

---

## Table of contents

1. [The story: why this exists (for everyone)](#the-story-why-this-exists-for-everyone)
2. [Who it is for](#who-it-is-for)
3. [What you can do — in plain language](#what-you-can-do--in-plain-language)
4. [A real-world workflow (case study)](#a-real-world-workflow-case-study)
5. [Roles, privacy, and trust](#roles-privacy-and-trust)
6. [Technical overview](#technical-overview)
7. [How the system is built (architecture)](#how-the-system-is-built-architecture)
8. [Technologies used](#technologies-used)
9. [Project structure](#project-structure)
10. [Local development](#local-development)
11. [Deploying the API (Render)](#deploying-the-api-render)
12. [Deploying the web app (Vercel)](#deploying-the-web-app-vercel)
13. [Deploying the web app (cPanel / Namecheap)](#deploying-the-web-app-cpanel--namecheap)
14. [Production smoke tests](#production-smoke-tests)
15. [Known limits](#known-limits)

### How this README was checked

User-facing claims below were **cross-checked against the application code** (`frontend/`, `backend/`) and the scripted API scenarios in `backend/scripts/api-test.ts`. Those API tests were **not re-run in this environment** (they need a configured `MONGODB_URI` test database). Wording here describes **what the product actually implements**, not a roadmap.

**Needs a configured backend to work in production:** URL/screenshot capture (MongoDB + ImageKit + capture engine on the API host). Until then, the dashboard shows the in-app **Setup** checklist instead of a full workflow.

---

## The story: why this exists (for everyone)

Imagine you are a **designer, developer, or agency** who just sent a client a link to their new homepage. They reply:

> “Can you move the button? Also the headline feels off — I marked up the PDF.”

You open the PDF. The arrow points somewhere near the hero, but you are not sure which breakpoint they used. You fix it. They say it is still wrong. Another round of screenshots lands in email.

**Eyrie Canvas** changes that conversation.

You paste the **live URL** of the page (or upload a screenshot). The tool **captures what the page looks like** and gives you a **review board**: a faithful picture of the site with pins, boxes, arrows, and threads attached **on the design itself**. You send **one link**. The client opens it in the browser — no install, no Figma seat, no login required for simple link-based reviews if you choose that mode. They click where they mean, type the note, and you see it in context.

For teams, it goes further: **workspaces** keep every project card in one place, **status** shows whether a page is in review, waiting on the client, or approved, and an **inbox** collects “assigned to me” and “please verify this fix” so nothing hides in Slack.

That is the product in one sentence: **feedback anchored to the page, not buried in chat.**

---

## Who it is for

| Audience | How they benefit |
|----------|------------------|
| **Freelancers & small studios** | Fast client sign-off without heavyweight tools. |
| **Web agencies** | Organised cards per client site, deadlines, approval trail. |
| **In-house web teams** | Internal review before launch; optional workspace-only visibility. |
| **Clients & stakeholders** | One link, point-and-comment; no technical setup. |
| **Developers (operators)** | Self-hostable stack, API backend, deploy to Vercel + Render or cPanel + Render. |

You do **not** need to know what MongoDB or Next.js means to **use** the app. You only need those details if you **host** or **extend** it (see [Technical overview](#technical-overview)).

---

## What you can do — in plain language

Only features that exist in the current app are listed. Items marked *(operators)* need the API and database configured first.

### Start a review (“canvas” or “card”)

- **From a website link** *(operators)* — paste a URL; the API captures a **snapshot** image you annotate (built-in Chromium on the server, with Microlink / mShots fallbacks when enabled).
- **From an image** — upload or drag a PNG/JPG when creating a card.
- **Snapshot or live page** — per page, choose **snapshot** (image) or **live** (embedded page in the board). Live mode depends on the target site allowing embeds and on your API/stream setup.
- **Several pages per card** — add more URLs or images; switch with page tabs.
- **Re-capture** — on a snapshot page, run capture again; the previous image is kept in **history**.
- **Compare** — when history exists, toggle **Compare** for a before/after view on that page (otherwise the button does not apply).

### Leave feedback that stays in place

- **Tools on the board** — browse, **pin** comment, **box**, **circle**, **arrow**, **line**, **freehand marker** (anchors stored in normalised 0–1 coordinates on the capture).
- **Severity** — **Blocker**, **Should fix**, or **Nit** on comments.
- **Threads & replies** — reply on a comment; **resolve** / reopen when your role allows.
- **Team-only comments** — workspace members can post notes clients **cannot see**; guests only see **everyone** visibility.
- **Assign** — managers/editors with permission can assign a thread to a workspace member (dropdown on the comment).
- **@mentions** — mentioning people in a comment creates **Inbox → Mentions** entries for them (workspace members).

### Share and control access

- **Share dialog** — copy review link (`/r/…`), set **visibility** (anyone with link / workspace only / invited only), **pause comments**, **deadline** datetime, and per-card **members** or **email invites**.
- **Card roles** — **Manager**, **Editor**, **Commenter**, **Viewer** (viewer is read-only on the board).
- **Guest reviewers** — open the share link, enter a **display name**; no account required when link access is allowed.
- **Signed-in access** — dashboard, inbox, org management, and workspace-only cards.

### Move work forward

- **Status (automatic)** — with no manual override: **Draft** (no comments yet) → **In review** (has comments) → **Changes requested** or **Approved** based on the latest **Finish review** decision; **Approved** returns to **In review** if new unresolved comments appear after that approval. **Archived** when the card is archived.
- **Status (manual)** — managers can pin **Waiting on client**, **Changes requested**, **Approved**, etc., via the status dropdown (overrides automatic).
- **Finish review** — **Approve** or **Request changes** with an optional note. **Open blockers** block **Approve** unless a **manager** uses **approve anyway** (recorded in history; clients cannot override blockers).
- **Request recheck** — team can flag a fixed thread as **Ready to check**; clients see those under **Inbox → Ready for you to check** and can resolve after verifying.
- **Inbox** (signed-in) — **Assigned to you**, **Ready for you to check**, **Mentions** (not email; inside the app).
- **History tab** on a card — paginated **event log** (captures, comments, approvals, status, etc.).
- **Export** — download annotated **PNG sheets** or **print** from the card actions; copy feedback as **Markdown**.

### Your account and team

- **Sign up / sign in** — email + password; **recovery code** shown once at signup for password recovery.
- **Workspaces** — create/rename orgs, switch active workspace, invite members (owner/admin).
- **Account** — profile name, change password, list/revoke sessions, sign out everywhere, delete account.
- **Claim previous guest cards** — if this browser still has a legacy guest key, dashboard offers to **claim** those cards into your signed-in account.

---

## A real-world workflow (case study)

This walkthrough only uses flows that ship in the product today. It is a **story**, not a live demo dataset.

**People:** *Alex* (studio owner, signed in), *Sam* (developer, workspace member), *Jordan* (client, uses the share link as a guest).

### Monday — open the review

1. Alex signs in and creates a workspace (e.g. **River Bakery**) from the dashboard.
2. Alex starts **New card**, pastes the staging homepage URL, chooses **snapshot** capture, and saves **“Homepage — round 1”**.
3. In **Share**, visibility stays **Anyone with the link**. Alex copies the review link and sends it to Jordan (email/Slack — **the app does not send reminders**).
4. Jordan opens `/r/…`, enters a name, taps the hero on the capture, and leaves a pin: *“Photo feels too dark on mobile.”* No login.

### Tuesday — internal QC

1. Sam signs in, opens the same card from the workspace list.
2. Sam adds a comment with **Visible to the team** and severity **Blocker** (clients do not see this note).
3. On that thread, Alex uses **Assign** and picks **Sam**. Sam later sees it under **Inbox → Assigned to you** (assignment happens on the card, not inside the inbox UI).
4. After fixing staging, Sam uses **Re-capture** on the page. Earlier snapshots stay in **history**; Sam turns on **Compare** to check the hero changed.

### Wednesday — client decision

1. Alex opens **Share** and sets a **deadline** (displayed on the card). Optional: set status to **In review** manually, or leave **Automatic** (the card is already **In review** once comments exist).
2. Jordan opens **Finish review**, chooses **Approve**, but an open **blocker** still exists → the app **refuses approve** (same behaviour as API test `open_blockers`).
3. Jordan submits **Request changes** with a short note instead. The card’s automatic status label becomes **Changes requested** (from the latest approval record).

### Thursday — wrap up

1. Sam **resolves** fixed threads. For items Jordan must verify, Sam uses **Request recheck** so they show **Ready to check**.
2. Jordan opens **Inbox → Ready for you to check**, jumps to the pin, and **resolves** after confirming.
3. Jordan (or Alex) uses **Finish review → Approve** when blockers are cleared.
4. Alex **archives** the card from the dashboard or card menu; the share link still works, with an archived banner on the board.

**What this case study is meant to show**

- One **review link** instead of scattered screenshots.
- Pins stay tied to the **capture**, not an email attachment.
- **Team-only** vs **client-visible** feedback is enforced in the API.
- **Finish review**, blockers, recheck, inbox, compare, and archive are separate, real features — not automatic email or PM notifications.

---

## Roles, privacy, and trust

### Organisation roles (workspace)

- **Owner** — full control; only owners may delete a workspace (per API rules).
- **Admin** — manage members and invites with owner-like workspace powers.
- **Member** — regular collaborator; on cards inherits **editor**-level access unless a stricter card role is set.
- **Viewer** — on workspace cards, inherits **commenter** on the board (can comment; not the same as card **Viewer**, which is read-only).

### Card roles (per review)

- **Manager** — share settings, members, invites, status override, assign, approve with blocker override.
- **Editor** — add pages, re-capture, structural edits.
- **Commenter** — add/reply; team visibility when they are workspace **team**.
- **Viewer** — read-only on the board.

### Visibility

- **Link** — convenient for clients; treat the link like a password.
- **Workspace** — stricter; good for internal-only boards.
- **Invite** — tightest; only listed people.

### Security notes (plain language)

- Passwords are handled by the **server**; sessions use **secure cookies** when deployed correctly.
- Review images are stored in **cloud media storage** (ImageKit), not scattered in email.
- The **browser talks to your website’s domain**; the server forwards API calls so login keeps working across modern browser privacy rules.

---

## Technical overview

Eyrie Canvas is a **two-part web application**:

| Part | Role |
|------|------|
| **Frontend** (`frontend/`) | Next.js app — UI, canvas tools, and a same-origin **API proxy** so cookies stay first-party. |
| **Backend** (`backend/`) | Express API on Node — auth, data, captures, images, live stream, business rules. |

Optional **`frontend-cpanel/`** is a deployment clone (custom Node `server.js`, `basePath`, cPanel packaging) for shared hosting.

Data lives in **MongoDB Atlas**. Captures and assets go to **ImageKit**. Page screenshots can use an in-house **Chromium (Puppeteer)** engine or external **Microlink / mShots** fallbacks.

Real-time updates on a card use **Server-Sent Events (SSE)** from the API (with a short-lived ticket from the frontend proxy where serverless timeouts apply).

---

## How the system is built (architecture)

```mermaid
flowchart LR
  subgraph users [Users]
    Browser[Web browser]
  end

  subgraph edge [Frontend host]
    Next[Next.js app]
    Proxy["/api/* proxy route"]
    Browser --> Next
    Next --> Proxy
  end

  subgraph api [Backend host]
    Express[Express API]
    Mongo[(MongoDB)]
    IK[ImageKit CDN]
    Chrome[Chromium capture]
    Proxy --> Express
    Express --> Mongo
    Express --> IK
    Express --> Chrome
  end

  Browser -. "SSE live stream (ticketed)" .-> Express
```

**Why the proxy exists**

If the browser called the API on a **different domain** (e.g. `*.onrender.com` while the app lives on `*.vercel.app` or your cPanel domain), **login cookies would not ride along**. Sign-in would look successful then immediately fail. All everyday REST traffic goes to **`your-site/api/...`**, and Next forwards it to the API with server-side configuration (`API_PROXY_TARGET` / `NEXT_PUBLIC_API_URL` on the server only).

---

## Technologies used

What powers each kind of task:

| What you experience | What powers it |
|---------------------|----------------|
| Pages, routing, review UI | **Next.js 16** (App Router), **React 19**, **TypeScript** |
| Styling & layout | **CSS** (global + canvas-specific styles), **Lucide** icons |
| Floating tooltips / popovers | **Floating UI** |
| REST calls from the browser | `fetch` + same-origin **`/api`** proxy |
| Login, sessions, roles | **Express 5**, **httpOnly cookies**, MongoDB-backed auth |
| Canvases, comments, orgs | **MongoDB** collections + indexed queries |
| Screenshots of URLs | **Puppeteer-core** + bundled **Chrome** on Render; optional **Microlink** / **mShots** |
| Stored images & captures | **ImageKit** upload + signed delivery |
| Live updates on a board | **SSE** (`EventSource`), presence & event log in MongoDB |
| Annotated export / print | Canvas-based rendering in the browser (`lib/annotate.ts`) |
| API contract & types | Shared TypeScript types (`lib/types.ts` / backend mirrors) |
| Local dev orchestration | **Bun** scripts (`scripts/dev-all.ts`); npm supported for cPanel |
| Cloud deploy (typical) | **Vercel** (web) + **Render** (API); API blueprint in `render.yaml` |
| Shared hosting deploy | **cPanel Node.js** using the `frontend-cpanel/` clone (`server.js`, subpath `basePath`) |

---

## Project structure

```
TechEyrie-UsePastal/
├── frontend/           # Main Next.js app (local dev & Vercel-style deploy)
├── frontend-cpanel/    # cPanel-ready clone (server.js, basePath, zip script)
├── backend/            # Express API + capture + MongoDB
├── scripts/            # Dev helpers (e.g. run API + web together)
├── render.yaml         # Render blueprint for API + Chrome install
└── README.md           # Product and operator guide (this file)
```

Key frontend areas:

- `app/` — routes: dashboard, canvas `/c/[id]`, login, inbox, account, orgs, join links.
- `components/` — `CanvasView`, comments, share/approval dialogs, capture wizard.
- `lib/` — API client, session, live stream, upload, export.

Key backend areas:

- `server/app.ts` — HTTP routes and orchestration.
- `server/auth.ts`, `workspaces.ts`, `comments.ts`, `capture.ts`, `live.ts`, `images.ts` — domain logic.
- `lib/capture/` — browser and third-party capture engines.

---

## Local development

### End users (non-technical)

Use the URL your team gives you. Create an account if asked; otherwise open the review link, enter your name, and click on the page to comment. Nothing to install on your computer.

### Operators — quick start

1. **Backend** — copy `backend/.env.example` to `backend/.env`. Fill **MongoDB** and **ImageKit** (required for captures). From `backend/`: install dependencies and run the API (`bun install` + `bun run dev`, or `npm` equivalents). Default listen: **127.0.0.1:4001**.
2. **Frontend** — copy `frontend/.env.example` to `frontend/.env`. For local dev the proxy targets `http://127.0.0.1:4001` by default (`API_PROXY_TARGET` / `API_DEV_ORIGIN`). From `frontend/`: `npm run dev` (or `bun run dev`) → **http://127.0.0.1:3000**.
3. **Together** — optional helper in `scripts/dev-all.ts` to run both processes.

Until MongoDB and ImageKit work, the signed-in dashboard shows the in-app **Setup** panel (health check) instead of a full capture workflow.

### Local environment variables (summary)

**Backend (`backend/.env`)**

| Variable | Purpose |
|----------|---------|
| `MONGODB_URI` | Atlas connection string including database name (e.g. `.../eyrie?retryWrites=true&w=majority`) |
| `IMAGEKIT_URL_ENDPOINT`, `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY` | Store and serve capture images |
| `IMAGEKIT_FOLDER` | Media library folder (default `/eyrie`) |
| `PUBLIC_API_ORIGIN` | Production API URL for image URLs; optional locally |
| `ALLOWED_ORIGINS` | Comma-separated browser origins in production (see Render section) |
| `SCREENSHOT_API_KEY` | Optional Microlink key for higher capture quota |

**Frontend (`frontend/.env`)**

| Variable | Purpose |
|----------|---------|
| `API_PROXY_TARGET` | Where Next proxies `/api/*` in production (your Render host) |
| `NEXT_PUBLIC_API_URL` | **Leave empty for Vercel-style deploy** — browser must not call Render directly; server proxy only. On **cPanel**, set on server for the proxy route (see cPanel section). |

---

## Deploying the API (Render)

The API is an **Express** Node service in `backend/`. `render.yaml` installs **Chrome** into the service for the built-in capture engine.

### Render environment variables

| Variable | Value |
|----------|--------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `PUBLIC_API_ORIGIN` | `https://<your-service>.onrender.com` — used for stream URLs and image links |
| `STREAM_ORIGIN` | Optional override for SSE stream URL |
| `ALLOWED_ORIGINS` | Comma-separated allowlist; supports `*.vercel.app` **without** `https://` prefix |
| `IMAGEKIT_*` | ImageKit endpoint and keys |
| `CHROME_CACHE_DIR`, `PUPPETEER_CACHE_DIR` | Set in blueprint; Chromium cache for captures |

**ALLOWED_ORIGINS example** (production + Vercel previews):

```text
https://your-app.vercel.app,*.vercel.app
```

Origins not listed get **403** from the API (including live SSE). Add your cPanel frontend origin when you host the web app there (e.g. `https://tools.example.com`).

**Free tier note:** Render sleeps when idle. The frontend proxy may return **502** with a readable “waking” style message until the API is up again.

**Build:** blueprint runs `bun install` and installs Puppeteer Chrome under `backend/.cache/puppeteer`. Health check path: `/api/health`.

---

## Deploying the web app (Vercel)

Use the main **`frontend/`** folder (not the cPanel clone).

### Why traffic goes through a proxy

The browser and API on different hosts (`*.vercel.app` vs `*.onrender.com`) are **different sites**. Session cookies would not be sent on cross-site API calls. Therefore:

- **REST** — browser calls **your Vercel origin** `/api/...`; Next route `app/api/[...path]/route.ts` forwards to Render. Cookie stays first-party; `/api/img` stays same-origin (required for PNG export without canvas taint).
- **Live SSE** — serverless cannot hold a long stream; the browser gets a **60-second, single-use, canvas-bound ticket** from the proxy, then connects to Render with `EventSource` (ticket is the auth, not cookies).

### Vercel environment variables

| Variable | Value |
|----------|--------|
| `API_PROXY_TARGET` | Render host, with or without `https://` |
| `NEXT_PUBLIC_API_URL` | **Unset / empty** — do not point the client bundle at Render |

Proxy runs Node with `force-dynamic` and `maxDuration = 60`. Large uploads: Vercel caps bodies ~4.5 MB; captures are sent as compressed image bytes client-side (≤2600 px JPEG) before upload.

---

## Deploying the web app (cPanel / Namecheap)

Use the **`frontend-cpanel/`** clone: custom **`server.js`**, **`next.config.js`** (not TypeScript on the server), optional subpath **`basePath`** (e.g. `/pastel-app`), and **`@next/swc-wasm-nodejs`** for hosts with old **glibc**. The API still runs on Render (or elsewhere); cPanel only hosts the Next app.

### Build on your PC (not on shared hosting)

```powershell
cd frontend-cpanel
$env:NEXT_PUBLIC_API_URL="https://your-api.onrender.com"   # used by server proxy; set before build if client env is baked
npm install
npm run build
.\scripts\prepare-cpanel-zip.ps1
```

Upload **`frontend-cpanel-deploy.zip`** from the repo parent folder. **`.next`** after build should be **tens of MB**, not a few KB.

### Zip contents

**Include:** `.next/`, `server.js`, `package.json`, `package-lock.json`, `next.config.js`, `app/`, `components/`, `lib/`, `tsconfig.json`, `next-env.d.ts`, **`.htaccess`**, `cpanel-dot-htaccess.txt` (backup if dotfiles are lost on extract).

**Exclude:** `node_modules/`, `.git/`, `.env`, `bun.lock`.

### cPanel — Setup Node.js App

| Setting | Value |
|---------|--------|
| Node.js | **20+** (22 is fine) |
| Application mode | **Production** |
| Application startup file | **`server.js`** |
| Application root | Folder where zip was extracted (`server.js` + `package.json` at top level) |
| Application URL | Your domain + subpath if using `basePath` (e.g. `tools.example.com` + `/pastel-app`) |

**Not** the main site `public_html` folder — use the Node app directory CloudLinux assigns (e.g. `~/tools.example.com/pastel-app`).

### cPanel — environment variables

| Variable | Required | Notes |
|----------|----------|--------|
| `API_PROXY_TARGET` or `NEXT_PUBLIC_API_URL` | **Yes** | Render API origin, no trailing slash — **server-side proxy only** |
| `PORT` | Set by host | Do not override |
| `HOSTNAME` | Optional | Default `0.0.0.0` in `server.js` |

Add **`ALLOWED_ORIGINS`** on the **API** for your cPanel URL. Rebuild and re-upload **`.next`** if you change `basePath` or `NEXT_BASE_PATH`.

### cPanel — after upload

1. Ensure **`.htaccess`** exists in the app root (CloudLinux **fails Start** if missing). Show hidden files in File Manager; use `cpanel-dot-htaccess.txt` renamed to `.htaccess` if needed.
2. **Run NPM Install** → **Start / Restart** app.
3. Login and network tab: API calls must go to **`https://your-domain/your-base-path/api/...`**, not the domain root `/api/...` and not directly to Render.

### cPanel — common failures

| Symptom | Fix |
|---------|-----|
| **503** Service Unavailable | Node crashed; read **`stderr.log`**. Missing **`.next`**, missing **`node_modules`** (run NPM Install), or SWC/glibc error |
| **`FileNotFoundError: .htaccess`** | Create empty `.htaccess` in app root; restart |
| **`GLIBC_2.29` / Failed to load SWC** | Use **`next.config.js`** + **`@next/swc-wasm-nodejs`**; build on PC; do not use `next.config.ts` on server |
| Login works but API 404 | **`basePath`** mismatch — client must call `{basePath}/api/...` (built into `frontend-cpanel`) |
| **`.next` ~4 KB** | Re-run `npm run build` locally and re-upload full zip |

cPanel runs **`node server.js`** (not `npm start`). `server.js` treats the app as **production** unless `NODE_ENV=development`.

---

## Production smoke tests

After first deploy (Vercel + Render or cPanel + Render):

1. **`GET https://<your-web-host>/api/health`** (include **`basePath`** on cPanel) → `configured: true` and expected database name.
2. **Sign in** → cookie `eyrie_session` on the **web** domain, `HttpOnly`, `Path=/` (or path including basePath), **not** on Render.
3. **Reload** → still signed in.
4. **New card** with URL or image capture → succeeds when ImageKit + Chrome are configured.
5. **Two windows** on same card → comment in A appears in B (SSE); brief disconnect reconnects with a new ticket.
6. **Guest link** `/r/<token>` → approve with open **blocker** → refused; **Request changes** works.
7. **Export PNG / print** → no tainted-canvas error.
8. **Sign out** → old stream ticket no longer connects.

**Automated API regression:** with `MONGODB_URI` pointing at a test database, run `backend/scripts/api-test.ts` (covers auth, blockers, approvals, recheck, invites, etc.).

---

## Known limits

- **No email or push notifications** — signals are the in-app **Inbox**, on-card **History**, and presence-style updates.
- **Live updates** use MongoDB polling / SSE (~1.5 s tail), not Redis; reconnect replays events.
- **History** retains on the order of **2 000 events** per card; older entries are trimmed.
- **Stream tickets** last **60 seconds**, single-use, invalidated on sign-out.
- **Capture** on small VMs is serialised (one Chromium page at a time); large pages may need Microlink/mShots or tuning env vars on the API.
- **Guest / client** cannot **approve over open blockers**; only **managers** can override (recorded in history).

---

## Name & license

**Eyrie Canvas** — visual review on any page.

This repository is **private** project code unless a separate license file states otherwise. Do not commit real `.env` files or secrets.