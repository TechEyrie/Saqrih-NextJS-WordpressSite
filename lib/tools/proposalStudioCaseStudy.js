const P = "/tools/proposal";
const DEVICES = `${P}/proposal-template.jpeg`;
const DESKTOP = `${P}/desktop.jpeg`;
const LAPTOP = `${P}/laptop.png`;
const TABLET = `${P}/tab.jpeg`;
const MOBILE = `${P}/mobile.jpeg`;

export const PROPOSAL_STUDIO_CASE_STUDY = {
  slug: "proposal-tool",
  name: "Proposal Studio",
  siteUrl: "https://tools.saqrih.com/proposal-tool",
  heroTitle:
    "Commercial proposals on a real A4 page, not another slide deck thread",
  heroIntro:
    "Proposal Studio lets you write scoped proposals on true A4 pages, refine them with AI, send a link to the client, and export a print-ready PDF, without fighting Word page breaks, pasting last month’s pricing into Canva, or hunting for “approved” in email.",
  meta: {
    industry: [
      "Studios & freelancers",
      "Teams with account & delivery roles",
      "Clients on links only",
    ],
    services: [
      "17 built-in templates plus saved workspace layouts",
      "Guided intake and client intake links with live A4 preview",
      "A4 editor, pagination, version history, design panel, comments",
      "AI assistant, insert and edit blocks with undo per turn",
      "Share links: PDF download, approve or request changes, optional expiry",
      "Roles: Owner, Admin, Editor, Viewer; pipeline Won/Lost labels",
      "Import PDF, rebuild editable content; browser-print PDF export",
    ],
    milestones: [
      "Monday: workspace & team roles",
      "Tuesday: template → live document",
      "Wednesday: client intake link",
      "Thursday: AI, design, and team comments",
      "Friday: share, PDF, approve, pipeline",
    ],
    timeline: [
      "Live · Saqrih · TechEyrie",
      "Next.js frontend + Express API + MongoDB",
    ],
  },
  images: {
    hero: DEVICES,
    heroAlt:
      "Proposal Studio on desktop monitor, laptop, tablet, and phone, workspace overview with New proposal and Start here onboarding",
    desktop: DESKTOP,
    laptop: LAPTOP,
    mobileWhite: MOBILE,
    mobileBlack: MOBILE,
    tabletWhite: TABLET,
    tabletBlack: TABLET,
    threeDevicesWhite: DEVICES,
    threeDevicesBlack: DEVICES,
    allDevicesWhite: DESKTOP,
    allDevicesBlack: DESKTOP,
  },
  gallery: [
    {
      src: DESKTOP,
      alt: "Proposal Studio desktop overview, proposal stats, Start here card with template, PDF import, and guided form, plus pick-edit-send steps",
      featured: true,
      frameBg: "#F5F2EC",
      caption:
        "Overview with pipeline cards, Start here (template · PDF · guided form), and the pick → edit → send path.",
    },
    {
      src: DEVICES,
      alt: "Proposal Studio responsive mockup, same workspace on monitor, laptop, tablet, and mobile",
      featured: true,
      frameBg: "#0a0a0a",
      caption: "One workspace experience from wide desktop down to phone.",
    },
    {
      src: TABLET,
      alt: "Proposal Studio on tablet, sidebar navigation, workspace dashboard, and new proposal actions",
      featured: true,
      frameBg: "#F5F2EC",
    },
    {
      src: LAPTOP,
      alt: "Proposal Studio on laptop, overview with proposals, changes requested, win rate, and awaiting reply cards",
      frameBg: "#F5F2EC",
    },
    {
      src: MOBILE,
      alt: "Proposal Studio mobile, bottom navigation for Overview, Proposals, Templates, and Settings",
      frameBg: "#F5F2EC",
    },
  ],
  story: {
    storyHeading:
      "Saqrih studio, templates, intake, and one link out the door",
    clientOverview:
      "Saqrih sells websites, catalogues, and retainers. Before Proposal Studio, someone would open Word or Canva, fight page breaks, paste pricing from an old quote, export a PDF, and hope the client’s approval stayed visible in email. The week below is illustrative fiction in Saqrih voice, it shows how a small studio moves from team setup through templates, client intake, editor polish, and a clear approve-or-changes answer on a share link. Every beat reflects product behaviour described in Proposal Studio today.",
    challenge: [
      "Starting proposals from scratch every time instead of trusted templates and structured intake.",
      "Client briefs trapped in meetings and email while pricing and scope live in separate files.",
      "Edits scattered across chat instead of on the document the client will actually sign.",
      "Approval buried in threads with no single PDF that matches what everyone saw on screen.",
    ],
    approach: [
      "Monday: the owner registers, gets a personal workspace automatically, and invites a designer as Editor and an account manager as Viewer, roles control who edits versus read/export.",
      "Tuesday: from Templates they open the Catalogue website or Professional services layout; the editor opens real A4 pages, not a wireframe that might export differently.",
      "Wednesday: they generate an intake link; the client answers guided questions with a live preview, saves draft answers in the browser if needed, and submits once, the studio turns responses into a proposal via the guided wizard.",
      "Thursday: the team adjusts copy, tables, and imagery on the canvas; AI turns pricing into phased tables or adds an executive summary with undo per turn; comments stay on the document.",
      "Friday: a share link with optional expiry goes to the client; they download PDF, approve or request changes with a note; the dashboard shows review status and Won/Lost when the deal closes.",
    ],
    outcomes: [
      "Templates and intake replaced blank-screen chaos; intake data stays on the document for regeneration later.",
      "Clients used intake and share links without accounts, draft autosave until submit on intake; read-only share with PDF and decisions.",
      "PDF export used the same on-screen A4 pages, no separate preview mode that could diverge.",
      "Pipeline labels (Won/Lost) and client review status surfaced on proposal cards, not a full PM suite or automated email.",
    ],
  },
  showcase: {
    eyebrow: "In the product",
    title: "Workspace overview from desktop to phone",
    galleryTitle: "Dashboard · Devices · Tablet · Mobile",
    deviceCards: [
      {
        label: "Desktop: overview & start here",
        image: DESKTOP,
        bg: "#1E3A30",
        objectFit: "contain",
      },
      {
        label: "Laptop: proposals pipeline at a glance",
        image: LAPTOP,
        bg: "#1F4638",
        objectFit: "contain",
      },
      {
        label: "Mobile: bottom nav & quick actions",
        image: MOBILE,
        bg: "#1F4638",
        objectFit: "contain",
      },
    ],
  },
  toolMeta: {
    heroEyebrow: "Tools · Proposal Studio · Live",
    primaryCta: {
      label: "Launch Proposal Studio",
      href: "https://tools.saqrih.com/proposal-tool",
      external: true,
    },
    secondaryCta: {
      label: "See how it flows",
      href: "#proposal-tool-flow",
      external: false,
    },
    launchCta: {
      eyebrow: "Ready to send a proposal that looks like the PDF?",
      title: "Launch Proposal Studio on your next scoped deal",
      body: "Start from a template or intake link, polish on real A4 pages, and share one link, approve, changes, and print-ready PDF included.",
    },
  },
};