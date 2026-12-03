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
  loadToolDetailContent,
} from "../../../../lib/tools/toolsRegistry";
import ToolDetailClient from "./ToolDetailClient";

export function generateStaticParams() {
  return getAllToolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const detail = await loadToolDetailContent(slug);
  if (!tool || !detail) return {};
  return buildPageMetadata({
    title: `${detail.seo.title} | ${TOOLS_PARENT.title}`,
    description: detail.seo.description,
    path: `${TOOLS_PARENT.path}/${tool.slug}`,
  });
}

export default async function ToolDetailRoute({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const detail = await loadToolDetailContent(slug);
  if (!tool || !detail) notFound();

  const path = `${TOOLS_PARENT.path}/${tool.slug}`;

  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: `${tool.name} — ${tool.tagline}`,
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