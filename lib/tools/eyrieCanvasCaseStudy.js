const E = "/tools/eyrie-canvas";
const DEVICES_FULL = `${E}/full-template.jpeg`;
const DEVICES_THREE = `${E}/three-devices.jpeg`;
const DESKTOP = `${E}/desktop.jpeg`;
const LAPTOP = `${E}/laptop.png`;
const MOBILE = `${E}/mobile.jpeg`;

const FRAME_CREAM = "#F7F5F0";

export const EYRIE_CANVAS_CASE_STUDY = {
  slug: "eyrie-canvas",
  name: "Eyrie Canvas",
  siteUrl: "https://tools.saqrih.com/pastel-app",
  heroTitle: "Feedback exactly where it belongs on the page",
  heroIntro:
    "Eyrie Canvas is visual review for real websites, paste a URL or screenshot, share one review link, and let clients and teammates point at the page, leave notes, approve work, and track what still needs fixing without email chains, loose screenshots, or “see the third bullet in my PDF.”",
  meta: {
    industry: [
      "Freelancers & studios",
      "Web agencies",
      "In-house teams",
      "Clients",
    ],
    services: [
      "Capture: URL or image snapshot, multi-page cards, re-capture history & compare",
      "Annotate on the board, pins, shapes, freehand, severity, threads & team-only notes",
      "Share & roles, review links, visibility, guests, Manager / Editor / Commenter / Viewer",
      "Finish review & inbox, approve or request changes, blockers, recheck, assign & mentions",
      "Export: annotated PNG sheets, print, and Markdown feedback copy",
    ],
    milestones: [
      "Alex: River Bakery workspace & round 1 capture",
      "Sam: internal QC, blockers & re-capture",
      "Jordan: finish review & blocker rules",
      "Archive: approve, recheck, wrap",
    ],
    timeline: [
      "Live · Saqrih · TechEyrie",
      "Next.js frontend + Express API",
      "SSE live updates on the board",
    ],
  },
  images: {
    hero: DEVICES_FULL,
    heroAlt:
      "Eyrie Canvas on monitor, laptop, tablet, and phone, workspace to capture pages and send one client review link",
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
    tabletWhite: DEVICES_THREE,
    tabletBlack: DEVICES_THREE,
    threeDevicesWhite: DEVICES_THREE,
    threeDevicesBlack: DEVICES_THREE,
    allDevicesWhite: DESKTOP,
    allDevicesBlack: DESKTOP,
  },
  gallery: [
    {
      src: DESKTOP,
      alt: "Eyrie Canvas desktop workspace, card filters, search, open feedback and archived tabs, and New card empty state",
      featured: true,
      frameBg: FRAME_CREAM,
      caption:
        "Workspace home: filter cards, search reviews, and start a capture with + New card.",
    },
    {
      src: DEVICES_FULL,
      alt: "Eyrie Canvas on four devices, same workspace from desktop through mobile",
      featured: true,
      frameBg: "#0a0a0a",
      caption: "Capture any page, send one link, responsive from wide screen to phone.",
    },
    {
      src: DEVICES_THREE,
      alt: "Eyrie Canvas on desktop, tablet, and phone showing the workspace dashboard",
      featured: true,
      frameBg: "#0a0a0a",
    },
    {
      src: LAPTOP,
      alt: "Eyrie Canvas on laptop: Naflan's workspace with client review messaging and card filters",
      frameBg: FRAME_CREAM,
    },
    {
      src: MOBILE,
      alt: "Eyrie Canvas mobile, workspace filters, status tabs, and New card call to action",
      frameBg: FRAME_CREAM,
    },
  ],
  story: {
    storyHeading:
      "River Bakery × Alex’s studio, one link instead of screenshot chaos",
    clientOverview:
      "River Bakery hired Alex’s studio to ship a new homepage. The usual failure mode: the client marks up a PDF, the arrow lands somewhere near the hero, nobody agrees which breakpoint they used, and another round of attachments lands in email. Eyrie Canvas replaces that loop with a faithful capture of the staging site, pins, boxes, and threads anchored on the design itself, plus one share link Jordan can open without an account. The story below is illustrative fiction, but every beat maps to product behavior verified against the application code and API scenarios.",
    challenge: [
      "Collecting client feedback that stays tied to the live page, not loose screenshots or vague email bullets.",
      "Running internal QC before Jordan sees work, including blocker-level notes clients must not see.",
      "Making approve / request-changes decisions honest when open blockers still exist on the board.",
      "Closing the loop when fixes need client verification without resorting to another screenshot thread.",
    ],
    approach: [
      "Alex created the River Bakery workspace, started a card from the staging homepage URL, and chose snapshot capture for round one.",
      "Shared a single review link with anyone-with-link visibility; Jordan entered a display name and left a pin on the hero, no login required.",
      "Sam joined from the workspace, posted team-only blocker comments, got assignments in Inbox, re-captured after fixes, and used Compare against history.",
      "Alex set a deadline in Share; Jordan used Finish review, Approve refused while blockers remained, then Request changes with a note as the product enforces.",
      "Sam resolved fixed threads and flagged recheck items; Jordan confirmed via Inbox → Ready for you to check before final Approve and archive.",
    ],
    outcomes: [
      "One review link replaced scattered screenshots; every comment stayed on the capture in normalized coordinates.",
      "Team-only visibility and blocker rules were enforced in the API, clients could not approve over open blockers without a manager override.",
      "Finish review, recheck, inbox assignments, compare, and archive behaved as separate, real features, not automatic email or PM notifications.",
      "Export and print remained available when the team needed annotated sheets or Markdown copy for handoff.",
    ],
  },
  showcase: {
    eyebrow: "In the product",
    title: "Your review workspace on every screen size",
    galleryTitle: "Workspace · Devices · Tablet & phone",
    deviceCards: [
      {
        label: "Desktop: cards, filters & search",
        image: DESKTOP,
        bg: "#1E3A30",
        objectFit: "contain",
      },
      {
        label: "Laptop: start a capture in seconds",
        image: LAPTOP,
        bg: "#1F4638",
        objectFit: "contain",
      },
      {
        label: "Mobile: new card & status tabs",
        image: MOBILE,
        bg: "#1F4638",
        objectFit: "contain",
      },
    ],
  },
  toolMeta: {
    heroEyebrow: "Tools · Eyrie Canvas · Live",
    primaryCta: {
      label: "Launch Eyrie Canvas",
      href: "https://tools.saqrih.com/pastel-app",
      external: true,
    },
    secondaryCta: {
      label: "See how it flows",
      href: "#eyrie-canvas-flow",
      external: false,
    },
    launchCta: {
      eyebrow: "Ready to review on the real page?",
      title: "Launch Eyrie Canvas on your next staging link",
      body: "Paste a URL, share one review link, and keep feedback anchored to the capture, not buried in chat.",
    },
  },
};