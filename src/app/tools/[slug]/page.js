import { notFound } from "next/navigation";
import { buildPageMetadata } from "../../../../lib/siteMetadata";
import JsonLd from "../../../../components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  webApplicationJsonLd,
  webPageJsonLd,
} from "../../../../lib/jsonLd";
import {
  TOOLS_PARENT,
  getAllToolSlugs,
  getToolBySlug,
  loadToolCaseStudy,
  loadToolDetailContent,
} from "../../../../lib/tools/toolsRegistry";
import { SCOPEBOARD_TOOL_SECTIONS } from "../../../../lib/tools/scopeboardToolSections";
import { EYRIE_CANVAS_TOOL_SECTIONS } from "../../../../lib/tools/eyrieCanvasToolSections";
import { PROPOSAL_STUDIO_TOOL_SECTIONS } from "../../../../lib/tools/proposalStudioToolSections";
import { TICKETING_APP_TOOL_SECTIONS } from "../../../../lib/tools/ticketingAppToolSections";
import ToolDetailClient from "./ToolDetailClient";

export function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  if (tool.layout === "case-study") {
    const caseStudy = await loadToolCaseStudy(slug);
    if (!caseStudy) return {};
    const seoDescription =
      tool.slug === "scopeboard"
        ? "Scopeboard is TechEyrie’s client proposal tool: shared priced boards with Must, Nice, and Out columns, version-locked proposal links, and honest client collaboration before you sign the SOW."
        : caseStudy.heroIntro;
    const seoTitle =
      tool.slug === "scopeboard"
        ? `Scopeboard: scope clarity before you sign | ${TOOLS_PARENT.title}`
        : tool.slug === "eyrie-canvas"
          ? `Eyrie Canvas: visual review on any page | ${TOOLS_PARENT.title}`
          : tool.slug === "proposal-tool"
            ? `Proposal Studio: proposals on a real A4 page | ${TOOLS_PARENT.title}`
            : tool.slug === "ticketing-app"
              ? `Saqrih Ticketing App: clients, projects, tasks & tickets | ${TOOLS_PARENT.title}`
              : `${caseStudy.heroTitle} | ${TOOLS_PARENT.title}`;
    return buildPageMetadata({
      title: seoTitle,
      description: seoDescription,
      path: `${TOOLS_PARENT.path}/${tool.slug}`,
    });
  }

  const detail = await loadToolDetailContent(slug);
  if (!detail) return {};
  return buildPageMetadata({
    title: `${detail.seo.title} | ${TOOLS_PARENT.title}`,
    description: detail.seo.description,
    path: `${TOOLS_PARENT.path}/${tool.slug}`,
  });
}

export default async function ToolDetailRoute({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const path = `${TOOLS_PARENT.path}/${tool.slug}`;

  if (tool.layout === "case-study") {
    const caseStudy = await loadToolCaseStudy(slug);
    if (!caseStudy) notFound();

    const faqs =
      slug === "scopeboard"
        ? SCOPEBOARD_TOOL_SECTIONS.faqs
        : slug === "eyrie-canvas"
          ? EYRIE_CANVAS_TOOL_SECTIONS.faqs
          : slug === "proposal-tool"
            ? PROPOSAL_STUDIO_TOOL_SECTIONS.faqs
            : slug === "ticketing-app"
              ? TICKETING_APP_TOOL_SECTIONS.faqs
              : [];
    const externalApp = tool.externalUrl?.startsWith("http")
      ? tool.externalUrl
      : undefined;
    const appJsonLd =
      slug === "scopeboard"
        ? webApplicationJsonLd({
            name: tool.name,
            description:
              "Interactive scope negotiation for agencies: priced Must / Nice / Out boards, locked proposal links, and client sign-off without spreadsheet chaos.",
            url: externalApp ?? path,
            applicationCategory: "BusinessApplication",
          })
        : slug === "eyrie-canvas"
          ? webApplicationJsonLd({
              name: tool.name,
              description: caseStudy.heroIntro,
              url: externalApp ?? path,
              applicationCategory: tool.category || "DesignApplication",
            })
          : slug === "proposal-tool"
            ? webApplicationJsonLd({
                name: tool.name,
                description: caseStudy.heroIntro,
                url: externalApp ?? path,
                applicationCategory: tool.category || "BusinessApplication",
              })
            : slug === "ticketing-app"
              ? webApplicationJsonLd({
                  name: tool.name,
                  description: caseStudy.heroIntro,
                  url: externalApp ?? path,
                  applicationCategory: tool.category || "BusinessApplication",
                })
              : externalApp
            ? webApplicationJsonLd({
                name: tool.name,
                description: caseStudy.heroIntro,
                url: externalApp,
                applicationCategory: tool.category,
              })
            : null;

    return (
      <>
        <JsonLd
          data={[
            webPageJsonLd({
              name: `${tool.name}: ${tool.tagline}`,
              description: caseStudy.heroIntro,
              url: path,
            }),
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: TOOLS_PARENT.title, url: TOOLS_PARENT.path },
              { name: tool.name, url: path },
            ]),
            appJsonLd,
            faqs.length ? faqPageJsonLd(faqs) : null,
          ].filter(Boolean)}
        />
        <ToolDetailClient tool={tool} caseStudy={caseStudy} />
      </>
    );
  }

  const detail = await loadToolDetailContent(slug);
  if (!detail) notFound();

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `${tool.name}: ${tool.tagline}`,
            description: detail.seo.description,
            url: path,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: TOOLS_PARENT.title, url: TOOLS_PARENT.path },
            { name: tool.name, url: path },
          ]),
          webApplicationJsonLd({
            name: tool.name,
            description: detail.seo.description,
            url: tool.externalUrl,
            applicationCategory: tool.category,
          }),
          faqPageJsonLd(detail.faqs),
        ].filter(Boolean)}
      />
      <ToolDetailClient tool={tool} detail={detail} />
    </>
  );
}