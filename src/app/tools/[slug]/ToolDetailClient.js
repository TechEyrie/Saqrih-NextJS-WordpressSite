"use client";

import ToolDetailPage from "../../../../components/tools/ToolDetailPage";

export default function ToolDetailClient({ tool, detail }) {
  if (!tool || !detail) return null;
  return <ToolDetailPage tool={tool} detail={detail} />;
}