/**
 * Single source of truth for Saqrih /tools hub and routing.
 */

export const TOOLS_PARENT = {
  path: "/tools",
  title: "Tools",
  description:
    "Product tools built by Saqrih and TechEyrie: Scopeboard for scoped Must/Nice/Out boards, Proposal Studio for A4 document proposals, Eyrie Canvas for in-page visual review on live URLs, and Saqrih Ticketing App for clients, projects, tasks, tickets, and a branded client portal.",
};

/**
 * @typedef {{
 *   slug: string;
 *   name: string;
 *   tagline: string;
 *   externalUrl: string;
 *   category: string;
 *   shortDesc: string;
 *   status: string;
 *   builtBy: string;
 *   previewImage?: string;
 *   featured?: boolean;
 *   layout?: "marketing" | "case-study";
 * }} ToolEntry
 */

/** @type {ToolEntry[]} */
export const TOOLS = [
  {
    slug: "scopeboard",
    name: "Scopeboard",
    tagline: "Scope clarity before you sign",
    externalUrl: "https://tools.saqrih.com/scopeboard",
    category: "Agency & proposals",
    shortDesc:
      "Shared priced boards with Must, Nice, and Out columns, lock versions, send proposal links, and let clients comment and sign without another spreadsheet thread.",
    status: "Live",
    builtBy: "Built by Saqrih · TechEyrie",
    previewImage: "/tools/scopeboard/imac-dashboard.png",
    featured: true,
    layout: "case-study",
  },
  {
    slug: "proposal-tool",
    name: "Proposal Studio",
    tagline: "A4 proposals from template to PDF",
    externalUrl: "https://tools.saqrih.com/proposal-tool",
    category: "Documents & proposals",
    shortDesc:
      "Write commercial proposals on true A4 pages, templates, client intake links, AI polish, share for approve or changes, and print-ready PDF without a separate design tool.",
    status: "Live",
    builtBy: "Built by Saqrih · TechEyrie",
    previewImage: "/tools/proposal/desktop.jpeg",
    featured: true,
    layout: "case-study",
  },
  {
    slug: "eyrie-canvas",
    name: "Eyrie Canvas",
    tagline: "Visual review on any page",
    externalUrl: "https://tools.saqrih.com/pastel-app",
    category: "Design & review",
    shortDesc:
      "Visual review for real websites, one link, feedback exactly where it belongs on the page.",
    status: "Live",
    builtBy: "Built by Saqrih · TechEyrie",
    previewImage: "/tools/eyrie-canvas/desktop.jpeg",
    featured: true,
    layout: "case-study",
  },
  {
    slug: "ticketing-app",
    name: "Saqrih Ticketing App",
    tagline: "Client work, tasks, and tickets",
    externalUrl: "https://tools.saqrih.com/ticketing-app",
    category: "Client work & support",
    shortDesc:
      "Organise clients, projects, tasks, and support tickets in one workspace, triage, boards, time, reports, and a branded client portal without in-product email.",
    status: "Live",
    builtBy: "Built by Saqrih · TechEyrie",
    previewImage: "/tools/ticketing-app/desktop.png",
    featured: true,
    layout: "case-study",
  },
];

export function getAllToolSlugs() {
  return TOOLS.map((t) => t.slug);
}

/**
 * @param {string} slug
 * @returns {ToolEntry | null}
 */
export function getToolBySlug(slug) {
  return TOOLS.find((t) => t.slug === slug) ?? null;
}

/**
 * Mega menu entries derived from TOOLS.
 * @returns {{ title: string; desc: string; href: string }[]}
 */
export function getToolsForMegaMenu() {
  return TOOLS.map((t) => ({
    title: t.name,
    desc: t.shortDesc,
    href: `${TOOLS_PARENT.path}/${t.slug}`,
  }));
}

/**
 * @param {string} slug
 * @returns {Promise<import('./scopeboardCaseStudy').SCOPEBOARD_CASE_STUDY | null>}
 */
export async function loadToolCaseStudy(slug) {
  if (slug === "scopeboard") {
    const mod = await import("./scopeboardCaseStudy");
    return mod.SCOPEBOARD_CASE_STUDY;
  }
  if (slug === "eyrie-canvas") {
    const mod = await import("./eyrieCanvasCaseStudy");
    return mod.EYRIE_CANVAS_CASE_STUDY;
  }
  if (slug === "proposal-tool") {
    const mod = await import("./proposalStudioCaseStudy");
    return mod.PROPOSAL_STUDIO_CASE_STUDY;
  }
  if (slug === "ticketing-app") {
    const mod = await import("./ticketingAppCaseStudy");
    return mod.TICKETING_APP_CASE_STUDY;
  }
  return null;
}

/**
 * @param {string} slug
 * @returns {Promise<null>}
 */
export async function loadToolDetailContent(slug) {
  void slug;
  return null;
}