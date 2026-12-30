"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { revealElements } from "../../lib/useRevealOnView";
import { TOOLS } from "../../lib/tools/toolsRegistry";

const LIME = "#d4ff6a";
const LIME_DARK = "#c8f04a";

function ToolCard({ tool, featured }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    return revealElements(el, { y: 24 });
  }, []);

  return (
    <article
      ref={cardRef}
      data-reveal
      style={{
        gridColumn: featured ? "1 / -1" : undefined,
        display: "grid",
        gridTemplateColumns: featured
          ? "repeat(auto-fit, minmax(min(100%, 280px), 1fr))"
          : undefined,
        gap: "clamp(20px, 3vw, 32px)",
        padding: "clamp(24px, 3vw, 36px)",
        borderRadius: "16px",
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(12px)",
        transition: "border-color 0.25s ease, transform 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(212,255,106,0.35)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div
        style={{
          position: "relative",
          minHeight: featured ? "clamp(180px, 28vw, 260px)" : "clamp(140px, 22vw, 200px)",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          background:
            "linear-gradient(145deg, rgba(212,255,106,0.08), rgba(0,0,0,0.25))",
        }}
      >
        {tool.previewImage ? (
          <Image
            src={tool.previewImage}
            alt={`${tool.name} product preview`}
            fill
            priority={featured}
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 40vw"}
            style={{ objectFit: "cover" }}
          />
        ) : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "0.72rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: LIME,
            }}
          >
            {tool.category}
          </span>
          <span
            style={{
              fontSize: "0.72rem",
              padding: "4px 10px",
              borderRadius: "999px",
              background: "rgba(200,240,74,0.15)",
              color: LIME_DARK,
              border: "1px solid rgba(200,240,74,0.35)",
            }}
          >
            {tool.status}
          </span>
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: featured ? "clamp(1.6rem, 3vw, 2.2rem)" : "clamp(1.35rem, 2.2vw, 1.65rem)",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          {tool.name}
        </h2>
        <p
          style={{
            margin: 0,
            color: LIME,
            fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)",
            fontWeight: 500,
          }}
        >
          {tool.tagline}
        </p>
        <p
          style={{
            margin: 0,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.6,
            fontSize: "clamp(0.95rem, 1.15vw, 1.05rem)",
          }}
        >
          {tool.shortDesc}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "0.85rem",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          {tool.builtBy}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "8px",
          }}
        >
          <Link
            href={`/tools/${tool.slug}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "12px 22px",
              borderRadius: "999px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.25)",
              color: "#fff",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}
          >
            Learn more
          </Link>
          {tool.externalUrl?.startsWith("http") ? (
            <a
              href={tool.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px 22px",
                borderRadius: "999px",
                background: LIME,
                color: "#162D24",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              Launch app
            </a>
          ) : tool.externalUrl ? (
            <Link
              href={tool.externalUrl}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "12px 22px",
                borderRadius: "999px",
                background: LIME,
                color: "#162D24",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              {tool.layout === "case-study" ? "Get access" : "Launch"}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function ToolsGrid() {
  const sorted = [...TOOLS].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  return (
    <section
      style={{
        padding: "clamp(48px, 8vw, 100px) clamp(20px, 5vw, 48px)",
        background: "#162D24",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(20px, 3vw, 28px)",
        }}
      >
        {sorted.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} featured={Boolean(tool.featured)} />
        ))}
      </div>
    </section>
  );
}