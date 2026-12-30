export const SCOPEBOARD_TOOL_SECTIONS = {
  features: [
    {
      title: "Three-column scope board",
      body: "Must Have, Nice to Have, and Out of Scope, fixed columns so committed work, optional lines, and exclusions stay visually honest while totals update on the server.",
      span: "wide",
      accent: "lime",
    },
    {
      title: "Server-priced integrity",
      body: "Browsers never send “the price should be X.” Clients move cards or quantities only where you allow; money math runs in integer minor units on the API.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Lock & snapshot",
      body: "Freeze an immutable version and share ID. The live board goes read-only until an owner unlocks for a new round, history and diffs stay intact.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Proposal link (no login)",
      body: "Branded Must / Nice / Out summary, comments, request box, optional scope builder, accept once per version, and e-sign with PDF when enabled.",
      span: "tall",
      accent: "lime",
    },
    {
      title: "Honest collaboration",
      body: "Board changes sync by short polling (~2.5s), fast enough for live calls, not pretending to be WebSocket video sync. Notification polls on a slower cadence.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Invites you control",
      body: "Team and client board access via links you copy and share, Slack, email, your choice. The product does not auto-email board invites; proposal sends need operator email config.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Staff-only context",
      body: "Internal notes and pricing guardrails never leak to clients. Locked proposals render from frozen snapshots, not the moving board.",
      span: "wide",
      accent: "default",
    },
  ],
  narrativeWeeks: [
    {
      week: "Week 1",
      title: "Workspace, board, and the three columns",
      cast: "Maya (Northwind Studio) · James & Priya join via invite",
      body: "Maya onboards a workspace and opens Harbor Website Redesign. The team builds cards across Must, Nice, and Out, with fixed, hourly, or per-quantity lines, tags, Markdown, and dependencies. James and Priya join as members through invite links Maya copies from Organization settings.",
      highlight: "Totals and timeline recalculate on the server whenever cards change.",
    },
    {
      week: "Week 2",
      title: "Live negotiation on the board",
      cast: "Elena (Harbor Logistics) · client invite",
      body: "Elena signs in with a project-scoped client invite, not anonymous on the board. She moves cards and adjusts quantities where permitted, but cannot edit rates or see internal notes. During a call she pulls a line from Nice to Have into Must; both browsers catch up on the next poll cycle.",
      highlight: "Priya’s internal note stays invisible to Elena; @mentions surface in Maya’s inbox after notification polling.",
    },
    {
      week: "Week 3",
      title: "Lock, send, and track",
      cast: "Maya · versions & delivery",
      body: "Maya locks the board into an immutable snapshot and share link. From versions she can send the proposal (when Resend is configured), set expiry, nudge with reminders, and read anonymous engagement insights, views and scroll depth, not named visitors.",
      highlight: "Optional AI narrative, translated proposal text, and scheduled reminders depend on operator setup.",
    },
    {
      week: "Week 4",
      title: "Public proposal, no account",
      cast: "Elena · /proposal/…",
      body: "Elena opens the link without a Scopeboard login. She comments per line, uses the request box, tunes optional packs through the live builder (each choice hits the server for a fresh quote), compares versions when v2 exists, and accepts or signs once per version.",
      highlight: "Second accept on the same version is rejected, replay protection by design.",
    },
    {
      week: "Week 5",
      title: "Portal and delivery handoff",
      cast: "Maya & Elena · portal + export",
      body: "Maya shares a client portal link for status and guidance. When integrations are connected, locked scope exports to Linear, ClickUp, Notion, or Trello, with tokens encrypted at rest on the backend.",
      highlight: "Scopeboard feeds delivery tools; it does not replace your PM stack or invoicing.",
    },
  ],
  flowSteps: [
    {
      title: "Onboarding",
      body: "The first teammate creates a workspace; others join through invite links you copy and share, Slack, email, whatever fits your process.",
    },
    {
      title: "Build & negotiate",
      body: "Drag cards across Must Have, Nice to Have, and Out of Scope. Collaboration updates on a short poll cycle, enough for live calls without pretending to be real-time video sync.",
    },
    {
      title: "Lock a version",
      body: "Freeze scope into an immutable snapshot and share ID. The live board goes read-only until an owner unlocks for a new round; history stays intact.",
    },
    {
      title: "Proposal & client actions",
      body: "Clients open a branded proposal link, no login required, comment, request changes, tune optional packs, and accept or sign once per version.",
    },
    {
      title: "Operate & hand off",
      body: "Manage requests and notifications, send reminders when email is configured, and export locked scope into your delivery tools when integrations are connected.",
    },
  ],
  forAgency: [
    "Spin up workspaces and projects with their own boards, settings, and version history.",
    "Collaborate on scope with sanitized Markdown, dependencies, filters, and staff-only internal notes.",
    "Invite clients to the board with granular permissions, they sign in, but cannot edit your rates.",
    "Lock, PDF, and send proposals with expiry, reminders, and anonymous engagement insights.",
    "Reuse templates, add-on packs, optional review-before-lock, and PM exports when you need them.",
  ],
  forClient: [
    "Open a proposal link and immediately see Must, Nice, and Out columns with totals and timeline.",
    "Tune optional scope through the live builder, each choice is repriced on the server.",
    "Ask for missing work via the request box; attach images when uploads are enabled for your agency.",
    "Comment on lines or the whole proposal; compare versions when a second lock exists.",
    "Sign electronically and keep a record, or follow everything from a simple portal link.",
  ],
  socialProof: [
    { label: "Priced board", value: "1 source of truth" },
    { label: "Proposal views", value: "Anonymous insights" },
    { label: "Client accept", value: "Once per version" },
    { label: "E2E coverage", value: "Playwright-verified flows" },
  ],
  trustPoints: [
    "Pricing integrity, clients send only allowed fields; totals always recompute on the server in integer minor units.",
    "Snapshot honesty, locked proposals show frozen JSON, not the live board; internal notes never leak to clients.",
    "Sessions stay on your domain, practical cookie-based sign-in when API and frontend are split across hosts.",
    "Uploads pass validation with optional CDN storage; rate limits protect public proposal and auth endpoints.",
    "Integration tokens are encrypted at rest; only the backend can call your PM vendors.",
  ],
  notList: [
    "Scopeboard does not process payments or replace your invoicing stack.",
    "It is not a full CRM or project-management suite, it feeds delivery tools through exports.",
    "Staff sign-in is email and password inside the product, no social OAuth shortcut today.",
  ],
  faqs: [
    {
      question: "Is the Northwind Studio × Harbor Logistics story real?",
      answer:
        "No, it is an illustrative walkthrough written in Saqrih voice to show how agencies and clients move from board to signed proposal. The mechanics described match how Scopeboard is designed to work in production and are exercised by the product’s Playwright E2E suite.",
    },
    {
      question: "Do clients need an account to see a proposal?",
      answer:
        "No. Public proposal links work without a Scopeboard login. Clients who join the live board use a client invite and sign in so permissions and polling sync apply.",
    },
    {
      question: "How “live” is collaboration on the board?",
      answer:
        "Changes propagate through polling every few seconds, not WebSockets. During a call both sides see updates quickly after the next refresh cycle, which keeps the architecture simple and predictable.",
    },
    {
      question: "Does Scopeboard email invites automatically?",
      answer:
        "Not for team or client board invites, you copy invite links and share them yourself. Outbound email for sends and reminders is optional and depends on your operator configuring a transactional provider.",
    },
    {
      question: "Can clients change prices?",
      answer:
        "No. Clients may move cards or adjust quantities only where you allow. Price edits are blocked at the API layer; all money math runs server-side.",
    },
    {
      question: "What are Must Have, Nice to Have, and Out of Scope?",
      answer:
        "Must Have is committed scope driving main price and timeline. Nice to Have holds optional lines. Out of Scope lists work you are explicitly not including, still visible so nothing is ambiguous.",
    },
    {
      question: "When are AI, uploads, and PM exports available?",
      answer:
        "Core scope, lock, and proposal flows work without them. AI narratives, image attachments on requests, and exports to Linear/ClickUp/Notion/Trello need optional keys and configuration on the deployment you run.",
    },
    {
      question: "How do we get access to Scopeboard?",
      answer:
        "Use the Launch CTA on this page to reach Saqrih, we will share access details, hosting options, and onboarding for your workspace.",
    },
  ],
};