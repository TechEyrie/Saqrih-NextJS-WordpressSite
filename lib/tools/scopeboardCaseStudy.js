const SCOPEBOARD_APP_URL = "https://tools.saqrih.com/scopeboard";
const S = "/tools/scopeboard";
const DEVICES_ALL = `${S}/across-apple-devices.png`;
const DEVICES_THREE = `${S}/responsive-three-devices.png`;
const DESKTOP = `${S}/imac-dashboard.png`;
const LAPTOP = `${S}/laptop.png`;
const TABLET = `${S}/tablet.png`;
const MOBILE = `${S}/mobile.png`;

const FRAME_DARK = "#0a0a0a";

export const SCOPEBOARD_CASE_STUDY = {
  slug: "scopeboard",
  name: "Scopeboard",
  siteUrl: SCOPEBOARD_APP_URL,
  heroTitle: "Clarity before the contract is signed",
  heroIntro:
    "Scopeboard is the TechEyrie client proposal tool: a shared, priced board where your agency and your client agree on what is in, what is optional, and what is explicitly out. Lock a version, send a polished proposal link, and let clients comment, tune options, and sign without another spreadsheet thread or PM login.",
  meta: {
    industry: ["Agencies & studios", "Client services", "Digital products"],
    services: [
      "Three-column scope boards",
      "Version-locked proposal links",
      "Client portal & e-signature",
      "Requests inbox & comments",
      "PM export (Linear, ClickUp, & more)",
    ],
    milestones: [
      "Maya: workspace & Harbor project",
      "Elena: client board + proposal",
      "Lock → send → track → sign",
      "Portal & delivery handoff",
    ],
    timeline: [
      "Live · Saqrih · TechEyrie",
      "Server-authoritative pricing",
      "Polling-based collaboration",
    ],
  },
  images: {
    hero: DEVICES_ALL,
    heroAlt:
      "Scopeboard on iMac, MacBook, iPad, and iPhone, marketing hero with live Must Have, Nice to Have, and Out of Scope board and committed total",
    heroFrame: {
      intrinsic: true,
      width: 1536,
      height: 1024,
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
    allDevicesWhite: DEVICES_ALL,
    allDevicesBlack: DEVICES_ALL,
  },
  gallery: [
    {
      src: DESKTOP,
      alt: "Scopeboard on iMac: Agree on the scope hero with Northwind live scope board, Must Have, Nice to Have, and Out of Scope columns, committed total, and timeline",
      featured: true,
      frameBg: FRAME_DARK,
      caption:
        "Landing hero plus embedded live board, server-calculated committed total and timeline update as cards move.",
    },
    {
      src: DEVICES_ALL,
      alt: "Scopeboard across Apple devices, same hero and scope board on iMac, MacBook, iPad, and iPhone",
      featured: true,
      frameBg: FRAME_DARK,
      caption: "One negotiation story from studio desktop through client phone.",
    },
    {
      src: DEVICES_THREE,
      alt: "Scopeboard responsive mockup on iMac, iPad, and iPhone with live scope board preview",
      featured: true,
      frameBg: FRAME_DARK,
    },
    {
      src: TABLET,
      alt: "Scopeboard on tablet, hero, trust bullets, and Must / Nice / Out columns with Updating live committed badge",
      frameBg: FRAME_DARK,
    },
    {
      src: LAPTOP,
      alt: "Scopeboard on MacBook, side-by-side hero copy and Northwind website redesign scope board with priced line items",
      frameBg: FRAME_DARK,
    },
    {
      src: MOBILE,
      alt: "Scopeboard on iPhone: Build your first board CTA and sign-in entry above the fold",
      frameBg: FRAME_DARK,
    },
  ],
  story: {
    storyHeading:
      "Northwind Studio × Harbor Logistics, from scope creep to a signed SOW",
    clientOverview:
      "Harbor Logistics hired Northwind Studio for a website redesign. Like most agencies, Northwind knew the failure mode: discovery becomes a brief, someone rebuilds scope in a spreadsheet, the client negotiates in email, and the signed statement of work no longer matches what anyone remembers. Scopeboard replaced that loop with one priced board, the fixed Must Have, Nice to Have, and Out of Scope columns, then frozen proposal versions Harbor could read without creating an account. The story below is illustrative fiction, but every beat maps to real product behavior verified in automated end-to-end tests.",
    challenge: [
      "Turning discovery notes into a defensible scope document that sales, delivery, and Harbor’s stakeholders all trust.",
      "Keeping optional work visible without letting “nice to have” quietly become committed scope mid-negotiation.",
      "Letting Elena participate live without edit access to rates, internal notes, or staff-only guardrails.",
      "Sending proposals that match what was agreed, snapshots clients see are frozen, not a board that keeps moving.",
    ],
    approach: [
      "Structured the engagement around three fixed columns: Must Have (committed scope and main price), Nice to Have (optional subtotal), and Out of Scope (explicitly excluded work, still priced for transparency when needed).",
      "Ran all pricing and timeline math on the server, Elena could move cards and quantities where Maya allowed, never rewrite prices from the browser.",
      "Onboarded James and Priya via invite links the team copied manually; onboarded Elena with a client invite so board permissions and polling sync applied.",
      "Locked immutable snapshots per proposal version, with public links for comment, optional tuning, accept-once-per-version, and optional e-signature plus PDF.",
      "Set honest expectations on sync: board polling every few seconds during calls, notification polling on a slower cadence, not instantaneous video-style sync.",
    ],
    outcomes: [
      "Northwind gets one priced source of truth, frozen versions, a requests inbox for Harbor’s asks, and optional export into Linear, ClickUp, Notion, or Trello.",
      "Harbor sees clear Must / Nice / Out columns, can adjust optional scope on the proposal when enabled, and signs off without learning Northwind’s PM stack.",
      "Internal notes and guardrails stayed staff-only; what Elena saw on the locked proposal came from the snapshot, not the live board.",
      "Outbound email, AI narratives, image uploads, and live PM APIs remain optional, core negotiation and sign-off work once the operator configures them.",
    ],
  },
  showcase: {
    eyebrow: "In the product",
    title: "Live scope board from desktop to phone",
    galleryTitle: "Hero · Devices · Tablet · Mobile",
    deviceCards: [
      {
        label: "Desktop: hero & live board",
        image: DESKTOP,
        bg: "#1E3A30",
        objectFit: "contain",
      },
      {
        label: "Laptop: Must / Nice / Out columns",
        image: LAPTOP,
        bg: "#1F4638",
        objectFit: "contain",
      },
      {
        label: "Mobile: start a board anywhere",
        image: MOBILE,
        bg: "#1F4638",
        objectFit: "contain",
      },
    ],
  },
  toolMeta: {
    heroEyebrow: "Tools · Scopeboard · Live",
    primaryCta: {
      label: "Open Scopeboard",
      href: SCOPEBOARD_APP_URL,
      external: true,
    },
    secondaryCta: {
      label: "See how it flows",
      href: "#scopeboard-flow",
      external: false,
    },
    launchCta: {
      eyebrow: "Ready to replace spreadsheet ping-pong?",
      title: "Open Scopeboard and build your first priced board",
      body: "Sign up, create a workspace, and run Must / Nice / Out negotiation with your client on one server-priced board, then lock and send a proposal link.",
    },
  },
};