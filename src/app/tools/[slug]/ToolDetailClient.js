"use client";

import ToolDetailPage from "../../../../components/tools/ToolDetailPage";
import ToolCaseStudyPage from "../../../../components/tools/ToolCaseStudyPage";

export default function ToolDetailClient({ tool, detail, caseStudy }) {
  if (!tool) return null;

  if (tool.layout === "case-study" && caseStudy) {
    return <ToolCaseStudyPage tool={tool} caseStudy={caseStudy} />;
  }

  if (!detail) return null;
  return <ToolDetailPage tool={tool} detail={detail} />;
}