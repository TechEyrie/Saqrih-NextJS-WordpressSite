export const EYRIE_CANVAS_TOOL_SECTIONS = {
  bentoHeading: "Everything anchored to the page",
  bentoSubtitle:
    "Eyrie Canvas is built for agencies, studios, and in-house teams who need visual review on real URLs, honest permissions, guest-friendly links, and decisions that respect blockers.",
  features: [
    {
      title: "URL & screenshot capture",
      body: "Paste a staging or production URL for a server-side snapshot, or upload a PNG/JPG. Add multiple pages per card, re-capture when the site changes, and compare against history when it exists.",
      span: "wide",
      accent: "lime",
    },
    {
      title: "Annotate on the board",
      body: "Pin comments plus boxes, circles, arrows, lines, and freehand markers, anchors stored in normalised coordinates on the capture so notes stay in place when you zoom or scroll.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Share & guest reviewers",
      body: "Copy a review link, set visibility (link / workspace / invite), optional deadline and pause-comments, and let guests enter a display name, no account required when link access is allowed.",
      span: "tall",
      accent: "lime",
    },
    {
      title: "Team-only & assign",
      body: "Workspace members can post notes clients cannot see. Managers and editors assign threads to teammates; assignments surface under Inbox → Assigned to you.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Status & finish review",
      body: "Automatic status follows comments and the latest finish-review decision, or managers override manually. Approve or Request changes with notes; open blockers block Approve unless a manager approves anyway (recorded in history).",
      span: "normal",
      accent: "default",
    },
    {
      title: "Recheck & inbox",
      body: "Flag fixed threads Ready to check for clients; workspace members see Mentions and assignments inside the app, not email pushes.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Export, compare & re-capture",
      body: "Download annotated PNG sheets or print from the card, copy feedback as Markdown, toggle Compare on snapshot history, and re-capture without losing prior images.",
      span: "wide",
      accent: "default",
    },
  ],
  timelineEyebrow: "Illustrative arc",
  timelineTitle: "Monday open review through Thursday wrap-up",
  narrativeWeeks: [
    {
      week: "Monday",
      title: "Open the review",
      cast: "Alex (studio owner) · Jordan (client, guest link)",
      body: "Alex signs in, creates the River Bakery workspace, and starts a new card from the staging homepage with snapshot capture. From Share, anyone-with-link stays on; Alex copies the review link and sends it to Jordan. Jordan opens /r/…, enters a name, taps the hero, and leaves a pin about mobile contrast, no login.",
      highlight: "One link replaces another round of emailed screenshots.",
    },
    {
      week: "Tuesday",
      title: "Internal QC",
      cast: "Sam (developer) · Alex",
      body: "Sam opens the card from the workspace, adds a team-only Blocker comment clients cannot see, and Alex assigns the thread to Sam. After fixes land on staging, Sam runs Re-capture; earlier snapshots stay in history and Compare confirms the hero changed.",
      highlight: "Assignments happen on the card; Sam sees work under Inbox → Assigned to you.",
    },
    {
      week: "Wednesday",
      title: "Client decision",
      cast: "Jordan · Alex",
      body: "Alex sets a deadline in Share. Jordan opens Finish review and chooses Approve, but an open blocker remains, the app refuses approve, same as the API’s open-blockers rule. Jordan submits Request changes with a short note instead; status reflects the latest approval record.",
      highlight: "Clients cannot override blockers; only managers can approve anyway (logged in history).",
    },
    {
      week: "Thursday",
      title: "Wrap up",
      cast: "Sam · Jordan · Alex",
      body: "Sam resolves fixed threads and uses Request recheck where Jordan must verify. Jordan opens Inbox → Ready for you to check, jumps to the pin, and resolves after confirming. When blockers are cleared, Finish review → Approve sticks; Alex archives the card, the share link still works with an archived banner.",
      highlight: "Recheck, inbox, compare, and archive are separate features, not automatic email reminders.",
    },
  ],
  flowEyebrow: "How it flows",
  flowTitle: "From new card to archive",
  flowId: "eyrie-canvas-flow",
  flowSteps: [
    {
      title: "Create card",
      body: "Paste a URL or upload an image, choose snapshot or live embed per page, and name the review round from your workspace dashboard.",
    },
    {
      title: "Annotate",
      body: "Use board tools to pin comments and draw shapes with Blocker, Should fix, or Nit severity, reply, resolve, and keep team-only notes off the client view.",
    },
    {
      title: "Share",
      body: "Copy the review link, set visibility and optional deadline, invite card members or email guests, and pause comments when you need quiet.",
    },
    {
      title: "Review & decide",
      body: "Guests and clients comment in context; finish review captures Approve or Request changes, blockers enforce honesty before sign-off.",
    },
    {
      title: "Archive & export",
      body: "Resolve and recheck until approved, archive when done, and export annotated PNGs or Markdown when you need a offline record.",
    },
  ],
  audienceTitle: "Built for studios and the clients they review with",
  forAgency: [
    "Spin up workspaces per client, keep every review card in one dashboard, and switch orgs without losing context.",
    "Capture live URLs or uploads, re-capture after deploys, and compare snapshot history before client review.",
    "Run internal QC with team-only comments, severities, assignments, and inbox items for your crew.",
    "Control share visibility, card roles (Manager, Editor, Commenter, Viewer), and deadlines from one dialog.",
    "Export annotated sheets or Markdown and read paginated History on each card when you need an audit trail.",
  ],
  forClient: [
    "Open one review link in the browser, enter a display name and click where you mean; no install or design tool seat.",
    "See only comments marked for everyone; team-only studio notes stay hidden by the API.",
    "Use Finish review to Approve or Request changes; the product blocks approve when blockers are still open.",
    "Verify fixes from Inbox → Ready for you to check when the team flags recheck items.",
    "Keep collaborating on the same capture instead of chasing PDF markups in email.",
  ],
  socialProof: [
    { label: "Client handoff", value: "One review link" },
    { label: "Sign-off rules", value: "Blockers enforced" },
    { label: "Internal QC", value: "Team-only notes" },
    { label: "Signals", value: "In-app inbox" },
  ],
  trustTitle: "Roles, visibility, and storage in plain language",
  trustPoints: [
    "Card roles: Manager, Editor, Commenter, and Viewer control who can share, re-capture, comment, or read-only on the board.",
    "Visibility modes, link, workspace, or invite-only; treat a link like a password when you share it broadly.",
    "Sessions stay first-party, the browser talks to your site’s domain; the Next.js app proxies API calls so login cookies work across split hosts.",
    "Passwords are handled on the server with secure httpOnly cookies when deployed correctly.",
    "Review images live in cloud media storage (ImageKit), not scattered across email attachments.",
  ],
  notTitle: "What Eyrie Canvas is not",
  notList: [
    "Eyrie Canvas does not send email or push notifications, inbox, History, and on-board presence are in the app.",
    "It is not a full project-management suite, status and finish review help you close visual review, not replace your PM stack.",
    "Live updates use Server-Sent Events with MongoDB-backed tails (~1.5 s), not Redis pub/sub.",
    "It does not auto-email review reminders, you copy links and nudge clients through Slack or email yourself.",
    "Guest and client reviewers cannot approve over open blockers; only managers can override, and it is recorded.",
  ],
  faqHeading: "Eyrie Canvas, explained",
  faqSubtitle:
    "Common questions about visual review links, permissions, and how teams close a round.",
  faqs: [
    {
      question: "Is River Bakery a real client?",
      answer:
        "No, the River Bakery walkthrough with Alex, Sam, and Jordan is an illustrative story written in Saqrih voice to show how studios and clients move from capture to approved archive. The mechanics described match what Eyrie Canvas implements today and are reflected in the product’s API test scenarios.",
    },
    {
      question: "Do clients need an account to leave feedback?",
      answer:
        "Not when you allow link access. Guests open the review URL, enter a display name, and comment on the capture. Signed-in access is for dashboard, inbox, org management, and workspace-only cards.",
    },
    {
      question: "How does capture work?",
      answer:
        "Operators configure MongoDB, ImageKit, and the API capture engine. Paste a URL for a server-side snapshot (built-in Chromium with optional Microlink / mShots fallbacks) or upload an image when creating a card.",
    },
    {
      question: "Can clients see internal blocker notes?",
      answer:
        "No. Workspace members can post team-only comments; guests and clients only see everyone-visible threads. The API enforces visibility on read and write.",
    },
    {
      question: "What happens if someone tries to approve with open blockers?",
      answer:
        "Approve is refused while unresolved blocker-severity threads exist, matching the API’s open-blockers behavior. Managers may approve anyway; that override is stored in History.",
    },
    {
      question: "How do assignments and recheck work?",
      answer:
        "Managers or editors assign threads on the card; assignees see items under Inbox → Assigned to you. After a fix, the team can Request recheck so clients verify under Inbox → Ready for you to check before resolving.",
    },
    {
      question: "How “live” is collaboration on a board?",
      answer:
        "Updates stream over Server-Sent Events from the API (with a short-lived ticket through the frontend proxy where serverless timeouts apply), fast enough for review sessions, with reconnect replay from the event log.",
    },
    {
      question: "What can I export?",
      answer:
        "From card actions you can download annotated PNG sheets, print, or copy feedback as Markdown, rendered in the browser from the capture and annotations.",
    },
    {
      question: "Where do I launch Eyrie Canvas?",
      answer:
        "Use Launch Eyrie Canvas on this page to open the live app, or self-host the Next.js frontend and Express API stack if you are operating your own deployment.",
    },
  ],
  launchCta: {
    eyebrow: "Ready to review on the real page?",
    title: "Launch Eyrie Canvas on your next staging link",
    body: "Paste a URL, share one review link, and keep feedback anchored to the capture, not buried in chat.",
  },
};