export const PROPOSAL_STUDIO_TOOL_SECTIONS = {
  bentoHeading: "One live document from template to PDF",
  bentoSubtitle:
    "Proposal Studio is for studios and freelancers who send scoped proposals often, true A4 pages, honest share links, and roles that keep account leads and delivery on the same doc without password sharing.",
  features: [
    {
      title: "Templates & workspace layouts",
      body: "Choose from 17 built-in categories (website, brand, retainer, SOW, and more), preview before you create, and save your own layouts as workspace templates from documents you have already built.",
      span: "wide",
      accent: "lime",
    },
    {
      title: "Client intake links",
      body: "Generate links from Templates → Intake links. Clients open /i/… without logging in, answer guided questions, and watch a live A4 preview update, draft answers autosave in their browser until submit.",
      span: "tall",
      accent: "lime",
    },
    {
      title: "A4 editor (core)",
      body: "Real paginated A4 pages with zoom, page rail, minimap, layers, undo/redo, version history with restore, and find/replace, cover blocks, tables, imagery, terms, and print-ready styling on the same canvas you export.",
      span: "wide",
      accent: "default",
    },
    {
      title: "AI assistant",
      body: "Chat in the left rail to insert and edit blocks, tables, themes, and images; streaming responses with optional undo for the last AI turn. Requires an API key on the server, without it, the assistant tells you it is not configured.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Share, PDF & approve",
      body: "Create share links with optional expiry; clients read read-only pages, download PDF, approve or request changes, and leave comments. Export uses browser print on the exact on-screen pages, WYSIWYG, not a hidden preview.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Team roles, comments & presence",
      body: "Invite Owner, Admin, Editor, or Viewer; comments thread on the document; see who else has the proposal open and when revisions change. Not character-level co-editing, each person saves with conflict handling.",
      span: "normal",
      accent: "default",
    },
    {
      title: "PDF import & pipeline",
      body: "Import PDF from Proposals to rebuild editable blocks where possible, then polish in the editor. Mark proposals Won or Lost for simple dashboard counts when the share link records client review.",
      span: "normal",
      accent: "default",
    },
  ],
  timelineEyebrow: "Illustrative arc",
  timelineTitle: "Monday team setup through Friday sign-off",
  narrativeWeeks: [
    {
      week: "Monday",
      title: "Set up the team",
      cast: "Saqrih owner · Designer (Editor) · Account manager (Viewer)",
      body: "The owner registers and a personal workspace is created automatically. From the dashboard they invite a designer as Editor and an account manager as Viewer. Roles control who can change documents versus who can only read and export.",
      highlight: "Viewers for account leads, editors for delivery, no shared passwords.",
    },
    {
      week: "Tuesday",
      title: "Start from something real",
      cast: "Studio · Templates",
      body: "On Templates they open the built-in Catalogue website layout or a lighter Professional services template, enter title and client name, and land in the editor with real A4 pages, the same layout that will export.",
      highlight: "Not a wireframe mockup, the canvas is the proposal.",
    },
    {
      week: "Wednesday",
      title: "Client words without another meeting",
      cast: "Studio · Client (guest intake)",
      body: "They generate an intake link and send it. The client opens without logging in, answers guided questions while a live preview updates, and can save draft answers in the browser. On submit, the studio converts responses into a new proposal via the guided wizard.",
      highlight: "Intake data stays on the document so you can regenerate content later.",
    },
    {
      week: "Thursday",
      title: "Polish on the page",
      cast: "Designer · Account lead · AI",
      body: "The team adjusts copy, pricing tables, and imagery on the canvas. AI turns pricing into phased tables or adds an executive summary, undo a bad turn and try again. Comments stay on the document; presence shows who is in the file when revisions change.",
      highlight: "Changes land on the document, not buried in a chat thread.",
    },
    {
      week: "Friday",
      title: "Send once, read the answer",
      cast: "Studio · Client (share link)",
      body: "They create a share link with optional expiry. The client reads the same pages, downloads PDF, and clicks Approve or Request changes with a note. The dashboard shows review status; when the deal closes, someone marks Won or Lost.",
      highlight: "One link, one PDF that matches what they saw, approval is explicit.",
    },
  ],
  flowEyebrow: "How it flows",
  flowTitle: "From template or intake to PDF out the door",
  flowId: "proposal-tool-flow",
  flowSteps: [
    {
      title: "Workspace & roles",
      body: "Sign up, get a workspace, invite teammates as Owner, Admin, Editor, or Viewer, and pick workspace defaults from Settings.",
    },
    {
      title: "Create",
      body: "Start from a built-in or saved template, the guided wizard (with optional AI on your brief), duplicate an existing proposal, or import a PDF.",
    },
    {
      title: "Edit & collaborate",
      body: "Work on paginated A4 pages, design panel, comments, version history, and AI edits with undo; presence tells you when someone else saved.",
    },
    {
      title: "Share with client",
      body: "Copy a share link, set optional expiry, and let the client read, comment where enabled, download PDF, and approve or request changes.",
    },
    {
      title: "Close & pipeline",
      body: "Track review status on the card, archive when done, and mark Won or Lost for dashboard counts.",
    },
  ],
  audienceTitle: "Built for studios and the clients they quote",
  forAgency: [
    "Send scoped proposals often and want one live A4 document instead of slides, email, and mismatched PDFs.",
    "Give account leads Viewer access and delivery Editors without sharing logins.",
    "Use 17 built-in templates plus saved workspace layouts and guided intake inside the app.",
    "Turn client intake submissions into proposals and keep intake data for regeneration.",
    "Import legacy PDFs, polish in the editor, and export print-ready PDF from the same pages clients saw.",
  ],
  forClient: [
    "Open an intake or share link in the browser, no account required for guided intake or read-only approval.",
    "See a live preview while answering intake questions; draft answers save locally until you submit once.",
    "On share links, read the proposal, download PDF, approve or request changes with a short note.",
    "Leave comments on shared pages where the studio enabled them, without a design tool seat.",
    "Get a clear message when a link is expired, revoked, or the proposal is archived.",
  ],
  socialProof: [
    { label: "Templates", value: "17 built-in" },
    { label: "Client handoff", value: "Link + PDF" },
    { label: "Sign-off", value: "Approve / changes" },
    { label: "Export", value: "WYSIWYG print" },
  ],
  trustTitle: "Roles, sessions, and share links in plain language",
  trustPoints: [
    "Workspace roles: Owners and admins manage members; Editors create and edit proposals; Viewers open, export, and use share flows without changing content.",
    "Sessions: Sign in with email and password; secure HTTP-only cookies; see active devices and revoke sessions or sign out everywhere from Settings.",
    "Share links: Optional expiry and revoke from the share panel; treat a public /s/… link like a password when you send it broadly.",
    "Client intake: /i/… links need no login; submissions are one-time after submit, with draft autosave only in the client’s browser until then.",
    "Optional services: Image uploads need ImageKit configured on the API; AI needs an OpenRouter key, both fail with clear messages when missing.",
  ],
  notTitle: "What is not in Proposal Studio (yet)",
  notList: [
    "Transactional email (SendGrid, etc.) is not integrated, verification and reset links are logged or dev-exposed, not mailed automatically.",
    "Billing and paid plans are structural only on the workspace, no checkout in the product.",
    "Image uploads require ImageKit env vars; otherwise uploads error with a clear message.",
    "AI requires an OpenRouter API key on the server; without it, the assistant explains it is not configured.",
    "No Google-Docs-style typing on the same character, presence and revision notifications only, with save/conflict handling per editor.",
    "No native Word or .docx export, PDF via browser print only.",
  ],
  faqHeading: "Proposal Studio, explained",
  faqSubtitle:
    "Common questions about A4 proposals, intake links, Scopeboard, and what clients need to sign off.",
  faqs: [
    {
      question: "Is the Saqrih studio week a real customer story?",
      answer:
        "No, the Monday-through-Friday walkthrough is illustrative fiction written in Saqrih voice to show how a studio uses templates, intake, the editor, and share links. The mechanics match Proposal Studio behaviour documented for the product today.",
    },
    {
      question: "How is Proposal Studio different from Scopeboard?",
      answer:
        "Scopeboard is priced Must / Nice / Out scope boards with version-locked proposal links and negotiation on columns. Proposal Studio is A4 document proposals, templates, guided intake, a paginated editor, AI, PDF share, and approve or request changes on pages, not column-based scoped boards.",
    },
    {
      question: "Do clients need an account?",
      answer:
        "Not for intake links or share links. Clients open /i/… or /s/… in the browser without logging in. Studio teammates sign in for the dashboard, editor, templates, and workspace management.",
    },
    {
      question: "Does the PDF match what we see in the editor?",
      answer:
        "Yes, PDF export uses the browser print engine on the exact on-screen A4 pages. There is no separate preview mode that might look different from export.",
    },
    {
      question: "Does the app send email for invites, verification, or share nudges?",
      answer:
        "Not yet, outbound email is not wired to a provider. Reset and verification links are generated by the API and may appear in logs or dev responses; you still copy share and intake links to clients yourself.",
    },
    {
      question: "What if AI or image upload is not configured?",
      answer:
        "AI requires an OpenRouter API key on the API, the assistant explains when it is missing. Image uploads require ImageKit env vars; otherwise uploads error with a clear message. The rest of the editor and share flows still work.",
    },
    {
      question: "Can two people edit the same proposal like Google Docs?",
      answer:
        "No character-level co-editing. You see live presence and get notified when the revision changes so you know someone else saved. Each person edits with undo/redo and conflict handling on save.",
    },
    {
      question: "What happens on a share link after approve or request changes?",
      answer:
        "The client submits approve or request changes with an optional note on the public share page. Review status surfaces on the proposal card and in the editor for the workspace.",
    },
    {
      question: "Can we start from an old PDF only?",
      answer:
        "Yes, from Proposals → Import PDF you upload a file. The app reads pages and rebuilds editable content where it can; you fix the rest in the editor like any other proposal.",
    },
    {
      question: "Where do I launch Proposal Studio?",
      answer:
        "Use Launch Proposal Studio on this page to open the live app at tools.saqrih.com/proposal-tool, or operate your own Next.js frontend and Express API deployment if you self-host.",
    },
  ],
  launchCta: {
    eyebrow: "Ready to send a proposal that looks like the PDF?",
    title: "Launch Proposal Studio on your next scoped deal",
    body: "Start from a template or intake link, polish on real A4 pages, and share one link, approve, changes, and print-ready PDF included.",
  },
};