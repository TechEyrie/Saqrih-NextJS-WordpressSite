/**
 * Single source of truth for Saqrih /tools hub and routing.
 */

export const TOOLS_PARENT = {
  path: "/tools",
  title: "Tools",
  description:
    "Product tools built by Saqrih and TechEyrie — starting with Eyrie Canvas for in-page visual review on live URLs.",
};

/** @typedef {import('./eyrieCanvasTool').EyrieCanvasDetail} ToolDetailContent */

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
 * }} ToolEntry
 */

/** @type {ToolEntry[]} */
export const TOOLS = [
  {
    slug: "eyrie-canvas",
    name: "Eyrie Canvas",
    tagline: "Visual review on any page",
    externalUrl: "https://pastel-clone-frontend.vercel.app/",
    category: "Design & review",
    shortDesc:
      "Drop comment pins on live staging or production URLs, share review links, and gather feedback without another screenshot thread.",
    status: "Live",
    builtBy: "Built by Saqrih · TechEyrie",
    previewImage: "/tools/eyrie-canvas-preview.svg",
    featured: true,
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
 * @param {string} slug
 * @returns {Promise<ToolDetailContent | null>}
 */
export async function loadToolDetailContent(slug) {
  if (slug === "eyrie-canvas") {
    const mod = await import("./eyrieCanvasTool");
    return mod.EYRIE_CANVAS_DETAIL;
  }
  return null;
}