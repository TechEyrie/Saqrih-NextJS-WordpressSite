"use client";

import { useEffect, useRef } from "react";
import SubServiceFAQ from "../services/subpage/SubServiceFAQ";
import { revealElements } from "../../lib/useRevealOnView";
import { SCOPEBOARD_TOOL_SECTIONS } from "../../lib/tools/scopeboardToolSections";
import { EYRIE_CANVAS_TOOL_SECTIONS } from "../../lib/tools/eyrieCanvasToolSections";
import { PROPOSAL_STUDIO_TOOL_SECTIONS } from "../../lib/tools/proposalStudioToolSections";
import { TICKETING_APP_TOOL_SECTIONS } from "../../lib/tools/ticketingAppToolSections";

const LIME = "#d4ff6a";
const LIME_DARK = "#c8f04a";
const BG = "#162D24";
const BG_CARD = "#1F4638";

const SECTIONS_BY_SLUG = {
  scopeboard: SCOPEBOARD_TOOL_SECTIONS,
  "eyrie-canvas": EYRIE_CANVAS_TOOL_SECTIONS,
  "proposal-tool": PROPOSAL_STUDIO_TOOL_SECTIONS,
  "ticketing-app": TICKETING_APP_TOOL_SECTIONS,
};

function SectionEyebrow({ children }) {
  return (
    <p
      style={{
        margin: "0 0 12px",
        fontSize: "0.72rem",
        fontWeight: 600,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: "rgba(200, 240, 74, 0.85)",
      }}
    >
      {children}
    </p>
  );
}

function SectionTitle({ children }) {
  return (
    <h2
      style={{
        margin: "0 0 clamp(28px, 4vw, 44px)",
        fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
        fontWeight: 700,
        color: "#fff",
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
      }}
    >
      {children}
    </h2>
  );
}

export function ToolFeatureBentoSection({ features, heading, subtitle }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(ref.current.querySelectorAll("[data-reveal]"), {
      y: 22,
      stagger: 0.05,
    });
  }, [features]);

  const gridSpan = (span) => {
    if (span === "wide") return "span 2";
    if (span === "tall") return "span 1 / span 2";
    return undefined;
  };

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(212,255,106,0.07), transparent 55%), #162D24",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        <SectionEyebrow>Product capabilities</SectionEyebrow>
        <SectionTitle>{heading || "Everything on one priced board"}</SectionTitle>
        {subtitle ? (
          <p
            data-reveal
            style={{
              margin: "0 0 clamp(28px, 4vw, 40px)",
              maxWidth: "62ch",
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.65,
              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
            }}
          >
            {subtitle}
          </p>
        ) : null}
        <div className="tool-bento-grid">
          {features.map((f) => (
            <article
              key={f.title}
              data-reveal
              className={`tool-bento-card tool-bento-${f.span || "normal"}`}
              style={{
                gridColumn: gridSpan(f.span),
                padding: "clamp(22px, 3vw, 32px)",
                borderRadius: "18px",
                background:
                  f.accent === "lime"
                    ? "linear-gradient(145deg, rgba(212,255,106,0.14), rgba(255,255,255,0.04))"
                    : "rgba(255,255,255,0.04)",
                border:
                  f.accent === "lime"
                    ? "1px solid rgba(212,255,106,0.28)"
                    : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 10px",
                  fontSize: "clamp(1.05rem, 1.35vw, 1.22rem)",
                  color: f.accent === "lime" ? LIME : "#fff",
                  fontWeight: 600,
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "rgba(255,255,255,0.74)",
                  lineHeight: 1.62,
                  fontSize: "clamp(0.92rem, 1.05vw, 1rem)",
                }}
              >
                {f.body}
              </p>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .tool-bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(18px, 2.4vw, 26px);
          align-items: stretch;
        }
        @media (max-width: 900px) {
          .tool-bento-grid { grid-template-columns: 1fr 1fr; }
          .tool-bento-wide, .tool-bento-tall { grid-column: span 2 !important; }
        }
        @media (max-width: 560px) {
          .tool-bento-grid { grid-template-columns: 1fr; }
          .tool-bento-wide, .tool-bento-tall { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}

export function ToolNarrativeTimelineSection({
  weeks,
  eyebrow = "Illustrative arc",
  title = "Five weeks from board to signed Harbor scope",
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(ref.current.querySelectorAll("[data-reveal]"), { y: 24, stagger: 0.07 });
  }, [weeks]);

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background: "linear-gradient(180deg, #0f1f19 0%, #162D24 100%)",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }} ref={ref}>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <SectionTitle>{title}</SectionTitle>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, position: "relative" }}>
          {weeks.map((w, i) => (
            <li
              key={w.week}
              data-reveal
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(72px, 88px) 1fr",
                gap: "clamp(16px, 2.5vw, 28px)",
                paddingBottom: i === weeks.length - 1 ? 0 : "clamp(28px, 4vw, 40px)",
                borderLeft: i === weeks.length - 1 ? "none" : "1px solid rgba(255,255,255,0.1)",
                marginLeft: "28px",
                paddingLeft: "clamp(20px, 3vw, 32px)",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "-6px",
                  top: "4px",
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  background: LIME,
                  boxShadow: `0 0 0 4px ${BG}`,
                }}
                aria-hidden
              />
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.72rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(200,240,74,0.85)",
                    fontWeight: 600,
                  }}
                >
                  {w.week}
                </p>
              </div>
              <div>
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)",
                    color: "#fff",
                    fontWeight: 600,
                  }}
                >
                  {w.title}
                </h3>
                <p
                  style={{
                    margin: "0 0 12px",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  {w.cast}
                </p>
                <p
                  style={{
                    margin: "0 0 14px",
                    color: "rgba(255,255,255,0.78)",
                    lineHeight: 1.65,
                    fontSize: "clamp(0.94rem, 1.05vw, 1rem)",
                  }}
                >
                  {w.body}
                </p>
                <p
                  style={{
                    margin: 0,
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "rgba(212,255,106,0.08)",
                    border: "1px solid rgba(212,255,106,0.18)",
                    color: "rgba(255,255,255,0.88)",
                    fontSize: "0.9rem",
                    lineHeight: 1.55,
                  }}
                >
                  {w.highlight}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ToolSocialProofStrip({ items }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(ref.current.querySelectorAll("[data-reveal]"), { y: 16, stagger: 0.06 });
  }, [items]);

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(36px, 5vw, 52px) clamp(20px, 5vw, 48px)",
        background: BG_CARD,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "clamp(20px, 3vw, 32px)",
          textAlign: "center",
        }}
      >
        {items.map((item) => (
          <div key={item.label} data-reveal>
            <div
              style={{
                fontSize: "clamp(1.35rem, 2.5vw, 1.75rem)",
                fontWeight: 700,
                color: LIME,
                lineHeight: 1.2,
              }}
            >
              {item.value}
            </div>
            <div
              style={{
                marginTop: "6px",
                fontSize: "0.82rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.55)",
                fontWeight: 600,
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ToolProductFlowSection({
  steps,
  id = "scopeboard-flow",
  flowEyebrow = "How it flows",
  flowTitle = "From workspace to signed scope",
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(ref.current.querySelectorAll("[data-reveal]"), {
      y: 20,
      stagger: 0.06,
    });
  }, [steps]);

  return (
    <section
      id={id}
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background: BG,
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }} ref={ref}>
        <SectionEyebrow>{flowEyebrow}</SectionEyebrow>
        <SectionTitle>{flowTitle}</SectionTitle>
        <ol
          className="tool-flow-list"
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "clamp(16px, 2.5vw, 24px)",
          }}
        >
          {steps?.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{
                padding: "clamp(22px, 3vw, 32px)",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: LIME_DARK,
                  color: "#162D24",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  marginBottom: "14px",
                }}
              >
                {i + 1}
              </span>
              <h3
                style={{
                  margin: "0 0 10px",
                  fontSize: "clamp(1.05rem, 1.3vw, 1.2rem)",
                  color: "#fff",
                  fontWeight: 600,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "rgba(255,255,255,0.72)",
                  lineHeight: 1.65,
                  fontSize: "clamp(0.92rem, 1.05vw, 1rem)",
                }}
              >
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <style>{`
        @media (min-width: 900px) {
          .tool-flow-list { grid-template-columns: repeat(5, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}

export function ToolAudienceSection({
  forAgency,
  forClient,
  audienceTitle = "Built for agencies and the clients they serve",
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(Array.from(ref.current.querySelectorAll("[data-reveal]")), { y: 22 });
  }, [forAgency, forClient]);

  const column = (title, items, accent) => (
    <div
      data-reveal
      style={{
        padding: "clamp(28px, 3.5vw, 40px)",
        borderRadius: "18px",
        background: BG_CARD,
        border: `1px solid ${accent}`,
        minHeight: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3
        style={{
          margin: "0 0 20px",
          fontSize: "clamp(1.2rem, 1.6vw, 1.45rem)",
          color: LIME,
          fontWeight: 600,
        }}
      >
        {title}
      </h3>
      <ul
        style={{
          margin: 0,
          padding: "0 0 0 1.1em",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {items.map((item) => (
          <li
            key={item.slice(0, 48)}
            style={{
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.6,
              fontSize: "clamp(0.92rem, 1.05vw, 1rem)",
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background: "linear-gradient(180deg, #142820 0%, #162D24 100%)",
      }}
    >
      <div ref={ref} style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <SectionEyebrow>Who it is for</SectionEyebrow>
        <SectionTitle>{audienceTitle}</SectionTitle>
        <div
          className="tool-audience-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "clamp(20px, 3vw, 32px)",
            alignItems: "stretch",
          }}
        >
          {column("For your agency", forAgency, "rgba(212,255,106,0.25)")}
          {column("For your clients", forClient, "rgba(255,255,255,0.12)")}
        </div>
      </div>
      <style>{`
        @media (max-width: 720px) {
          .tool-audience-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

export function ToolTrustSection({
  trustPoints,
  trustTitle = "Pricing and privacy in plain language",
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    return revealElements(ref.current, { y: 18 });
  }, [trustPoints]);

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background: BG,
      }}
    >
      <div ref={ref} data-reveal style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <SectionEyebrow>Trust & integrity</SectionEyebrow>
        <SectionTitle>{trustTitle}</SectionTitle>
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {trustPoints.map((point) => (
            <li
              key={point.slice(0, 40)}
              style={{
                display: "flex",
                gap: "14px",
                alignItems: "flex-start",
                padding: "clamp(16px, 2vw, 20px) clamp(18px, 2.5vw, 24px)",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.88)",
                lineHeight: 1.6,
                fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
              }}
            >
              <span style={{ color: LIME, flexShrink: 0, marginTop: "2px" }} aria-hidden>
                ✓
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ToolNotSection({ notList, notTitle = "What Scopeboard is not" }) {
  return (
    <section
      style={{
        padding: "clamp(40px, 6vw, 72px) clamp(20px, 5vw, 48px)",
        background: "#0f1f19",
      }}
    >
      <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
        <SectionEyebrow>Honest boundaries</SectionEyebrow>
        <h2
          style={{
            margin: "0 0 24px",
            fontSize: "clamp(1.35rem, 2.4vw, 1.85rem)",
            color: "rgba(255,255,255,0.92)",
            fontWeight: 600,
          }}
        >
          {notTitle}
        </h2>
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            textAlign: "left",
          }}
        >
          {notList.map((item) => (
            <li
              key={item}
              style={{
                color: "rgba(255,255,255,0.65)",
                fontSize: "clamp(0.92rem, 1.05vw, 1rem)",
                lineHeight: 1.55,
                paddingLeft: "1.25em",
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  color: "rgba(255,255,255,0.35)",
                }}
              >
                •
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ToolFaqSection({ faqs, heading = "Scopeboard, explained", subtitle }) {
  return (
    <SubServiceFAQ
      heading={heading}
      subtitle={
        subtitle ||
        "Common questions about how Scopeboard fits agency sales and client sign-off."
      }
      faqs={faqs}
    />
  );
}

export default function ToolCaseStudyExtras({ slug, variant = "full" }) {
  const data = SECTIONS_BY_SLUG[slug];
  if (!data) return null;

  const bento =
    data.features?.length && (variant === "full" || variant === "bento-only") ? (
      <ToolFeatureBentoSection
        features={data.features}
        heading={data.bentoHeading}
        subtitle={
          data.bentoSubtitle ??
          (slug === "scopeboard"
            ? "Scopeboard is built for agency sales and client sign-off, one workspace, honest permissions, and proposals clients can actually read."
            : undefined)
        }
      />
    ) : null;

  if (variant === "bento-only") return bento;

  const body = (
    <>
      {data.narrativeWeeks?.length ? (
        <ToolNarrativeTimelineSection
          weeks={data.narrativeWeeks}
          eyebrow={data.timelineEyebrow}
          title={data.timelineTitle}
        />
      ) : null}
      {data.flowSteps?.length ? (
        <ToolProductFlowSection
          steps={data.flowSteps}
          id={data.flowId || "scopeboard-flow"}
          flowEyebrow={data.flowEyebrow}
          flowTitle={data.flowTitle}
        />
      ) : null}
      <ToolAudienceSection
        forAgency={data.forAgency}
        forClient={data.forClient}
        audienceTitle={data.audienceTitle}
      />
      {data.socialProof?.length ? <ToolSocialProofStrip items={data.socialProof} /> : null}
      <ToolTrustSection trustPoints={data.trustPoints} trustTitle={data.trustTitle} />
      {data.notList?.length ? (
        <ToolNotSection notList={data.notList} notTitle={data.notTitle} />
      ) : null}
      <ToolFaqSection
        faqs={data.faqs}
        heading={data.faqHeading}
        subtitle={data.faqSubtitle}
      />
    </>
  );

  if (variant === "rest") return body;
  return (
    <>
      {bento}
      {body}
    </>
  );
}