import { buildPageMetadata } from "../../../lib/siteMetadata";
import JsonLd from "../../../components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  blogCollectionJsonLd,
  webPageJsonLd,
} from "../../../lib/jsonLd";
import { TOOLS_PARENT, TOOLS } from "../../../lib/tools/toolsRegistry";
import ToolsHubClient from "./ToolsHubClient";

export const metadata = buildPageMetadata({
  title: TOOLS_PARENT.title,
  description: TOOLS_PARENT.description,
  path: TOOLS_PARENT.path,
});

export default function ToolsHubPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({
            name: "Saqrih Tools",
            description: TOOLS_PARENT.description,
            url: TOOLS_PARENT.path,
          }),
          breadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: TOOLS_PARENT.title, url: TOOLS_PARENT.path },
          ]),
          blogCollectionJsonLd({
            name: "Saqrih Tools",
            description: TOOLS_PARENT.description,
            url: TOOLS_PARENT.path,
            items: TOOLS.map((t) => ({
              name: t.name,
              url: `${TOOLS_PARENT.path}/${t.slug}`,
            })),
          }),
        ].filter(Boolean)}
      />
      <ToolsHubClient />
    </>
  );
}