export const TICKETING_APP_TOOL_SECTIONS = {
  bentoHeading: "Internal delivery and a client front door",
  bentoSubtitle:
    "Saqrih is for teams who serve clients, one workspace for tasks, tickets, projects, and time; a separate branded portal so clients raise requests and see progress without sitting in your internal board.",
  features: [
    {
      title: "Overview & my day",
      body: "Start with open tasks, tickets, projects, and overdue counts, my day surfaces what is assigned to you; at-risk clients highlight slipping work; agent approvals wait for owner or admin when scheduled agents are on.",
      span: "wide",
      accent: "lime",
    },
    {
      title: "Triage queue",
      body: "Work tickets one at a time, change priority, assign someone, reply in-thread, move on. The queue respects priority and due dates with keyboard-friendly flows.",
      span: "normal",
      accent: "lime",
    },
    {
      title: "Client portal",
      body: "Clients see only their company, open requests, projects, deliverables, and recent work. Ask for something creates a ticket; when work is complete they approve for a clear record on both sides.",
      span: "tall",
      accent: "lime",
    },
    {
      title: "Tasks & tickets boards",
      body: "List and board views, saved filters, drag to change status, bulk assign or status with undo where supported, CSV export with current filters, and quick add, including voice draft when AI is configured.",
      span: "wide",
      accent: "default",
    },
    {
      title: "Calendar & capacity",
      body: "Due dates across tasks, tickets, and milestones, with timeline and capacity views so managers see load per person over the coming weeks.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Intake & guest share",
      body: "Publish public intake forms that create real work without an account; guest share links show read-only project status and a small Ask box limited to that page’s data.",
      span: "normal",
      accent: "default",
    },
    {
      title: "Timesheets & reports",
      body: "Timer and manual time on tasks and tickets; command center for 7/30/90 days, workload per person, WIP per client, overdue lists, and CSV export for time and overdue items.",
      span: "normal",
      accent: "default",
    },
  ],
  timelineEyebrow: "Illustrative arc",
  timelineTitle: "Monday triage through Thursday reporting",
  narrativeWeeks: [
    {
      week: "Monday",
      title: "Internal morning",
      cast: "Nadia (member) · Triage",
      body: "Nadia opens Overview, my day and at-risk clients, then Triage for tickets: priority, assignee, reply, next. On Tasks she switches list and board, bulk-updates status, and exports CSV with the current filters.",
      highlight: "Tasks and tickets share patterns; triage keeps support work moving.",
    },
    {
      week: "Tuesday",
      title: "Client portal",
      cast: "Omar (client)",
      body: "Omar logs in to the portal, not the internal sidebar. He submits a request, follows the thread, and approves when the team marks work complete. Portal Ask answers from his visible data when AI is on.",
      highlight: "Clients never see other companies or staff-only reports.",
    },
    {
      week: "Wednesday",
      title: "People & links",
      cast: "Leila (admin)",
      body: "Leila invites members and clients via join links, handles password reset links manually, publishes an intake form, and creates a guest share page for a stakeholder who does not need a login.",
      highlight: "No outbound email, you copy links and messages in the app.",
    },
    {
      week: "Thursday",
      title: "Reports & automation",
      cast: "Managers · Automations",
      body: "Reports brief the team on WIP and workload; Brief me summarises live numbers. Automations react to status and SLA events; scheduled agents leave proposals on Overview until a human approves.",
      highlight: "Automation proposes; people decide, nothing applies silently.",
    },
  ],
  flowEyebrow: "How it flows",
  flowTitle: "From request to approved delivery",
  flowId: "ticketing-app-flow",
  flowSteps: [
    {
      title: "Workspace & roles",
      body: "Owner, admin, member, and client roles, members see all clients; clients use the portal only. Switch workspaces when you belong to more than one organisation.",
    },
    {
      title: "Capture work",
      body: "Quick add tasks, client requests in the portal, public intake submissions, or tickets from triage, everything ties to clients and projects where relevant.",
    },
    {
      title: "Deliver & collaborate",
      body: "Assign, comment, change status on list or board, log time on the timer, and use calendar capacity to balance load.",
    },
    {
      title: "Client visibility",
      body: "Portal threads, guest share pages, and optional Portal Ask, clients approve completed work for a shared record.",
    },
    {
      title: "Measure & automate",
      body: "Reports, CSV exports, automations, and scheduled agents with human approval on Overview.",
    },
  ],
  audienceTitle: "Built for client-serving teams and their clients",
  forAgency: [
    "Run projects and support tickets in one workspace with honest roles, not a generic chat app.",
    "Triage, bulk edits, saved views, and CSV export for operational teams.",
    "Branded client portal, intake forms, and guest share without giving clients the internal board.",
    "Timesheets and reports tied to the same tasks and tickets you deliver on.",
    "Automations and agents that propose changes; owners and admins approve before anything applies.",
  ],
  forClient: [
    "Portal-only access, your requests, projects, and deliverables, not other clients’ work.",
    "Raise requests, read threads, and approve when the team marks work complete.",
    "Use intake or share links without an account when the studio shares them.",
    "Notifications in the app, the product does not email you automatically.",
  ],
  socialProof: [
    { label: "Roles", value: "4 fixed" },
    { label: "Client view", value: "Portal" },
    { label: "Email", value: "Links only" },
    { label: "Workspaces", value: "Up to 5 owned" },
  ],
  trustTitle: "Roles, links, and notifications in plain language",
  trustPoints: [
    "Fixed roles, owner, admin, member, and client; no custom role builder.",
    "Client isolation, client role cannot open internal tasks, tickets board, or staff reports.",
    "Join and reset, invite via /join/[token]; password reset links are generated for you to send outside the app.",
    "In-app bell, updates appear in the product; there is no transactional email provider wired.",
    "Optional AI, assistant, voice draft, and Brief me need server keys; they fail clearly when missing.",
  ],
  notTitle: "What Saqrih deliberately does not do",
  notList: [
    "No transactional email for invites, resets, or “you have a notification.”",
    "No custom roles, only owner, admin, member, client.",
    "No unlimited owned workspaces, owners can create up to five workspaces they own.",
    "Clients cannot use the internal task board or see other clients’ data.",
    "Assistant and push need server configuration; core task and ticket flows work without them.",
  ],
  faqHeading: "Saqrih Ticketing App, explained",
  faqSubtitle:
    "Common questions about the client portal, tasks versus tickets, and how invites work without email.",
  faqs: [
    {
      question: "Is the Saqrih Studio week a real customer story?",
      answer:
        "No, the Monday-through-Thursday walkthrough is illustrative fiction written in Saqrih voice to show how a team uses overview, triage, tasks, tickets, and the client portal. The mechanics match Saqrih behaviour documented for the product today.",
    },
    {
      question: "Can clients use the internal task board?",
      answer:
        "No. The client role is portal-only, they see their requests, projects, and deliverables, submit new requests, and approve completed work. Members and admins use the full internal app.",
    },
    {
      question: "Does the app send email for invites or notifications?",
      answer:
        "No. Invites, password resets, and updates are links you share and messages inside the app. The bell menu shows notifications; there is no outbound email integration.",
    },
    {
      question: "What is the difference between tasks and tickets?",
      answer:
        "Both support list and board views, comments, time logging, and bulk actions. Tickets are oriented to client-facing support work and triage; tasks carry internal delivery. The same patterns apply to filters, exports, and assignees.",
    },
    {
      question: "How do public intake and guest share work?",
      answer:
        "Admins publish intake forms at /intake/[workspace]/[form], submissions create real work without an account. Guest share links at /share/[token] show read-only status for stakeholders who do not need logins.",
    },
    {
      question: "What are scheduled agents?",
      answer:
        "When enabled, agents inspect the workspace on a schedule and leave proposals on Overview, status changes, assignments, or comments. Nothing applies until an owner or admin accepts or rejects.",
    },
    {
      question: "How many workspaces can I own?",
      answer:
        "An owner can create up to five workspaces they own. Being a member in someone else’s workspace does not count against that cap.",
    },
    {
      question: "Where do I launch Saqrih?",
      answer:
        "Use Launch Saqrih Ticketing App on this page to open the live app at tools.saqrih.com/ticketing-app, or deploy the client and Express API from this repository if you self-host.",
    },
  ],
  launchCta: {
    eyebrow: "Give clients a portal, not your task board",
    title: "Launch Saqrih and run clients, projects, tasks, and tickets together",
    body: "Open the workspace, triage tickets, keep delivery on tasks, and let clients raise requests and approve work in their branded portal.",
  },
};