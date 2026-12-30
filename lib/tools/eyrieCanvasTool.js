/**
 * @deprecated Superseded by eyrieCanvasCaseStudy.js + eyrieCanvasToolSections.js (case-study layout).
 * Kept temporarily for reference; /tools/eyrie-canvas no longer loads this module.
 *
 * Deep marketing content for /tools/eyrie-canvas (Eyrie Canvas by Saqrih / TechEyrie).
 */

/** @typedef {{
 *   seo: { title: string; description: string };
 *   hero: { title: string; lead: string; stats: { value: string; label: string }[] };
 *   overview: { heading: string; paragraphs: string[] };
 *   audiences: { title: string; desc: string }[];
 *   features: { title: string; desc: string }[];
 *   steps: { step: string; title: string; desc: string }[];
 *   useCases: { title: string; desc: string }[];
 *   tech: { heading: string; intro: string; principles: { title: string; desc: string }[] };
 *   faqs: { question: string; answer: string }[];
 *   faqHeading: string;
 *   faqSubtitle: string;
 *   cta: { heading: string; lead: string; buttonLabel: string };
 * }} EyrieCanvasDetail */

export const EYRIE_CANVAS_DETAIL = /** @type {EyrieCanvasDetail} */ ({
  seo: {
    title: "Eyrie Canvas",
    description:
      "Eyrie Canvas is Saqrih’s visual review layer for live websites: pin comments on any URL, share review links, and align agencies, dev teams, QA, and stakeholders without screenshot chaos.",
  },
  hero: {
    title: "Eyrie Canvas",
    lead:
      "Collect pinpoint feedback on real pages—not flat mockups. Eyrie Canvas overlays a review layer on live URLs so your team marks what to fix, discusses in context, and ships with fewer back-and-forth loops.",
    stats: [
      { value: "Live", label: "Review on real URLs" },
      { value: "Async", label: "Stakeholder-friendly" },
      { value: "Team", label: "Shared review links" },
    ],
  },
  overview: {
    heading: "Feedback that stays on the page",
    paragraphs: [
      "Design QA, UAT, and client reviews often collapse into long email chains and annotated screenshots that drift out of date the moment someone deploys. Eyrie Canvas keeps feedback anchored to the actual experience in the browser—desktop, tablet, or mobile widths.",
      "Think of it as a transparent review canvas on top of your site: teammates and clients drop pins where something looks off, leave threaded notes, and follow a single link instead of re-explaining coordinates in Slack.",
      "Eyrie Canvas is built by Saqrih and TechEyrie for delivery teams who ship web products weekly and need a lightweight alternative to heavy enterprise suites.",
    ],
  },
  audiences: [
    {
      title: "Digital agencies",
      desc: "Run client rounds on staging without exporting PDFs. One link, one truth.",
    },
    {
      title: "Product & engineering",
      desc: "Developers see pins in context—layout, copy, and interaction bugs map to real DOM.",
    },
    {
      title: "QA & release",
      desc: "Regression passes on production-like builds with a repeatable review checklist.",
    },
    {
      title: "Stakeholders",
      desc: "Non-technical reviewers comment visually without learning your ticketing tool.",
    },
  ],
  features: [
    {
      title: "Pin comments on live URLs",
      desc: "Paste any accessible URL and attach feedback exactly where it belongs on the page.",
    },
    {
      title: "Shareable review links",
      desc: "Generate a link guests can open—no account friction for quick client sign-off.",
    },
    {
      title: "Responsive capture mindset",
      desc: "Review at the breakpoint that matters; catch mobile-only issues before launch.",
    },
    {
      title: "Team collaboration",
      desc: "Keep design, dev, and content in one thread per page instead of scattered docs.",
    },
    {
      title: "Async review workflows",
      desc: "Time zones stop blocking you—reviewers comment when they are available.",
    },
    {
      title: "Browser-first workflow",
      desc: "Open Eyrie Canvas, load the site, mark up, and move on—no desktop app required.",
    },
    {
      title: "Context-rich notes",
      desc: "Short replies sit beside the pin so nobody asks “which button?” again.",
    },
    {
      title: "Built for shipping teams",
      desc: "Opinionated for web delivery speed, not generic document markup.",
    },
  ],
  steps: [
    {
      step: "01",
      title: "Open Eyrie Canvas",
      desc: "Launch the app and start a new review session from your dashboard.",
    },
    {
      step: "02",
      title: "Load the page",
      desc: "Enter the staging or production URL you want the team to inspect.",
    },
    {
      step: "03",
      title: "Drop pins & notes",
      desc: "Click where work is needed—copy tweaks, spacing, broken states, or UX gaps.",
    },
    {
      step: "04",
      title: "Invite reviewers",
      desc: "Share the review link with clients, QA, or internal leads.",
    },
    {
      step: "05",
      title: "Triage & resolve",
      desc: "Developers fix issues, mark threads done, and redeploy for a final pass.",
    },
    {
      step: "06",
      title: "Sign off & ship",
      desc: "Close the review when pins are clear—launch with confidence.",
    },
  ],
  useCases: [
    {
      title: "Pre-launch staging review",
      desc: "Agencies walk clients through a staging URL with pins instead of a slide deck.",
    },
    {
      title: "Post-deploy hotfix validation",
      desc: "QA confirms a patch on production without another full test script rewrite.",
    },
    {
      title: "Content & localization checks",
      desc: "Marketing verifies copy and RTL/layout on the real template.",
    },
    {
      title: "Design system rollouts",
      desc: "Compare component pages side by side with consistent annotation habits.",
    },
    {
      title: "Accessibility spot checks",
      desc: "Flag contrast, focus, and heading issues directly on rendered pages.",
    },
    {
      title: "Vendor handoffs",
      desc: "External dev shops receive visual specs tied to URLs your team owns.",
    },
  ],
  tech: {
    heading: "Principles behind Eyrie Canvas",
    intro:
      "Eyrie Canvas is a focused web application—fast to open, clear to use, and aligned with how Saqrih delivers client sites and products.",
    principles: [
      {
        title: "URL-native reviews",
        desc: "The page is the source of truth; annotations reference what users actually see.",
      },
      {
        title: "Lightweight sessions",
        desc: "Start quickly for ad-hoc reviews without configuring a full PM suite.",
      },
      {
        title: "Secure sharing posture",
        desc: "Review links are meant for controlled distribution to your project circle.",
      },
      {
        title: "Modern web stack",
        desc: "Built as a responsive web app you can extend alongside your delivery pipeline.",
      },
    ],
  },
  faqHeading: "Eyrie Canvas FAQ",
  faqSubtitle: "Common questions from agencies and product teams",
  faqs: [
    {
      question: "What is Eyrie Canvas?",
      answer:
        "Eyrie Canvas is a visual review tool that lets you place comment pins on live web pages. It is designed for web teams who need clear, in-context feedback without exporting screenshots.",
    },
    {
      question: "Who is Eyrie Canvas for?",
      answer:
        "Agencies, in-house product squads, QA engineers, and client stakeholders who review websites or web apps before and after release.",
    },
    {
      question: "Do reviewers need an account?",
      answer:
        "Shared review links are built for low-friction guest access. Your internal workflow may use signed-in users for session management—check in-app options when you open Eyrie Canvas.",
    },
    {
      question: "Can I review password-protected or staging sites?",
      answer:
        "If your staging URL is reachable from the reviewer’s browser (VPN, basic auth, or public staging), you can load it in Eyrie Canvas. Restricted environments may need network access aligned with your security policy.",
    },
    {
      question: "Does it replace my project management tool?",
      answer:
        "No—it complements Jira, Linear, or Asana by making the visual spec obvious. Many teams copy resolved pin notes into tickets if they need formal tracking.",
    },
    {
      question: "How is this different from sending screenshots?",
      answer:
        "Screenshots go stale and lose responsive context. Pins stay tied to the live page so developers reproduce issues faster.",
    },
    {
      question: "Is Eyrie Canvas only for design feedback?",
      answer:
        "Design is the sweet spot, but teams also use it for copy, functional UI bugs, and release validation on real builds.",
    },
    {
      question: "Who built Eyrie Canvas?",
      answer:
        "Eyrie Canvas is built by Saqrih and TechEyrie—the same team behind custom web applications, SaaS products, and WordPress delivery for clients in Qatar and internationally.",
    },
    {
      question: "Where do I open the app?",
      answer:
        "Use the “Try Eyrie Canvas” buttons on this page or visit the hosted app directly. The experience runs in your browser.",
    },
  ],
  cta: {
    heading: "Try Eyrie Canvas on your next review",
    lead:
      "Open the app, paste a staging URL, and share a link with your team in minutes.",
    buttonLabel: "Try Eyrie Canvas",
  },
});