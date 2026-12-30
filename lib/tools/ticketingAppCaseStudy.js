const T = "/tools/ticketing-app";
const DEVICES_ALL = `${T}/all-devices.png`;
const DEVICES_THREE = `${T}/three-devices.png`;
const DESKTOP = `${T}/desktop.png`;
const LAPTOP = `${T}/laptop.png`;
const TABLET = `${T}/tab.png`;
const MOBILE = `${T}/mobile.png`;

const FRAME_GALLERY = "#0a0a0a";

export const TICKETING_APP_CASE_STUDY = {
  slug: "ticketing-app",
  name: "Saqrih Ticketing App",
  siteUrl: "https://tools.saqrih.com/ticketing-app",
  heroTitle: "Clients, projects, tasks, and tickets in one work system",
  heroIntro:
    "Saqrih organises client work for studios and consultancies, your team sees overview, triage, tasks, tickets, and reports inside the app; each client gets a branded portal for their requests and progress. Invites and updates are links you share and messages in the app, not another email ping-pong thread.",
  meta: {
    industry: [
      "Studios & agencies",
      "Client services teams",
      "Clients on portal only",
    ],
    services: [
      "Overview: open work, at-risk clients, agent approvals",
      "Triage: keyboard-friendly ticket queue",
      "Tasks & tickets, list, board, bulk, CSV export",
      "Client portal, requests, projects, deliverables, approve",
      "Intake forms & guest share links",
      "Timesheets, calendar capacity & reports",
      "Automations, scheduled agents & webhooks",
    ],
    milestones: [
      "Monday: internal overview & triage",
      "Tuesday: client portal experience",
      "Wednesday: people, intake & share links",
      "Thursday: reports & automations",
    ],
    timeline: [
      "Live · Saqrih · TechEyrie",
      "Next.js client + Express API + MongoDB",
    ],
  },
  images: {
    hero: DEVICES_ALL,
    heroAlt:
      "Saqrih on monitor, laptop, tablet, and phone: Overview dashboard with tasks, tickets, triage, and workspace sidebar",
    heroFrame: {
      intrinsic: true,
      width: 1517,
      height: 640,
      wellBackground: "#050505",
    },
    desktop: DESKTOP,
    laptop: LAPTOP,
    mobileWhite: MOBILE,
    mobileBlack: MOBILE,
    tabletWhite: TABLET,
    tabletBlack: TABLET,
    threeDevicesWhite: DEVICES_THREE,
    threeDevicesBlack: DEVICES_THREE,
    allDevicesWhite: DESKTOP,
    allDevicesBlack: DESKTOP,
  },
  gallery: [
    {
      src: DESKTOP,
      alt: "Saqrih desktop Overview: Good day greeting, open tasks and tickets counts, needs attention, your work, and recent activity",
      featured: true,
      frameBg: FRAME_GALLERY,
      caption:
        "Staff Overview: sidebar Work links (Clients, Projects, Tasks, Triage), KPI cards, and Ask assistant.",
    },
    {
      src: DEVICES_ALL,
      alt: "Saqrih responsive mockup: Overview dashboard on four screen sizes",
      featured: true,
      frameBg: FRAME_GALLERY,
      caption: "One workspace from desktop through mobile, the client portal is a separate surface.",
    },
    {
      src: DEVICES_THREE,
      alt: "Saqrih on desktop, tablet, and phone showing Overview and navigation",
      featured: true,
      frameBg: FRAME_GALLERY,
    },
    {
      src: TABLET,
      alt: "Saqrih tablet Overview, compact header, stat cards, your work, recent activity, and projects",
      frameBg: FRAME_GALLERY,
    },
    {
      src: LAPTOP,
      alt: "Saqrih on laptop: Overview with Ctrl+K search, Live status, and owner workspace card",
      frameBg: FRAME_GALLERY,
    },
    {
      src: MOBILE,
      alt: "Saqrih mobile Overview, stacked KPI cards, needs attention, and Ask floating action",
      frameBg: FRAME_GALLERY,
    },
  ],
  story: {
    storyHeading: "Saqrih Studio, one week from triage to client sign-off",
    clientOverview:
      "Saqrih Studio serves several clients at once, some jobs are multi-month projects, others are quick support tickets. Before Saqrih, overdue work hid in spreadsheets and clients chased updates by message. The week below is illustrative fiction in Saqrih voice, it shows how an internal team uses overview, triage, tasks, and tickets while clients stay in the portal. Every beat reflects product behaviour documented for Saqrih today.",
    challenge: [
      "No single place to see overdue work, assignees, and which clients need attention.",
      "Clients mixed into internal boards or left guessing in email threads.",
      "Support tickets and project tasks tracked in different tools with no shared history.",
      "Managers could not trust time logs or approval records across both sides.",
    ],
    approach: [
      "Monday: Nadia opens Overview, my day, at-risk clients, and triage for tickets one at a time with keyboard-friendly actions.",
      "Tuesday: Omar (client) lands in the portal only, submit requests, follow threads, approve completed work without seeing internal tasks.",
      "Wednesday: Leila invites people via join links, publishes intake forms, and creates guest share pages for stakeholders who do not need logins.",
      "Thursday: Reports snapshot WIP and workload; automations and scheduled agents propose changes that humans approve on Overview.",
    ],
    outcomes: [
      "Internal team worked tasks and tickets with list, board, bulk, and CSV export, clients never saw the internal sidebar.",
      "Portal Ask and in-app notifications replaced notification email, the product does not send transactional mail.",
      "Time entries on tasks and tickets rolled into timesheets and report exports.",
      "Clear approve records when the team marked work complete and the client confirmed in the portal.",
    ],
  },
  galleryFrameBg: FRAME_GALLERY,
  showcase: {
    eyebrow: "In the product",
    title: "Overview dashboard on every screen size",
    galleryTitle: "Overview · Devices · Tablet · Mobile",
    deviceCards: [
      {
        label: "Desktop: Overview & sidebar",
        image: DESKTOP,
        bg: "#1E3A30",
        objectFit: "contain",
      },
      {
        label: "Laptop: tasks, tickets & reports entry",
        image: LAPTOP,
        bg: "#1F4638",
        objectFit: "contain",
      },
      {
        label: "Mobile: KPI cards & Ask",
        image: MOBILE,
        bg: "#1F4638",
        objectFit: "contain",
      },
    ],
  },
  toolMeta: {
    heroEyebrow: "Tools · Saqrih Ticketing App · Live",
    primaryCta: {
      label: "Launch Saqrih Ticketing App",
      href: "https://tools.saqrih.com/ticketing-app",
      external: true,
    },
    secondaryCta: {
      label: "See how it flows",
      href: "#ticketing-app-flow",
      external: false,
    },
    launchCta: {
      eyebrow: "Give clients a portal, not your task board",
      title: "Launch Saqrih and run clients, projects, tasks, and tickets together",
      body: "Open the workspace, triage tickets, keep delivery on tasks, and let clients raise requests and approve work in their branded portal.",
    },
  },
};