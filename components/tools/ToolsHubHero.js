"use client";

import { useEffect, useRef } from "react";
import { revealElements } from "../../lib/useRevealOnView";

const LIME = "#d4ff6a";

export default function ToolsHubHero() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll("[data-reveal]");
    return revealElements(Array.from(els), { y: 28, stagger: 0.06 });
  }, []);

  return (
    <section
      ref={rootRef}
      style={{
        position: "relative",
        padding: "clamp(100px, 14vw, 160px) clamp(20px, 5vw, 48px) clamp(48px, 8vw, 80px)",
        background:
          "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(212,255,106,0.12), transparent 55%), #162D24",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gap: "clamp(20px, 3vw, 32px)",
        }}
      >
        <p
          data-reveal
          style={{
            margin: 0,
            fontSize: "clamp(0.75rem, 1vw, 0.82rem)",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: LIME,
            fontWeight: 500,
          }}
        >
          Tools by Saqrih
        </p>
        <h1
          data-reveal
          style={{
            margin: 0,
            fontSize: "clamp(2.25rem, 5.5vw, 4rem)",
            lineHeight: 1.05,
            fontWeight: 600,
            color: "#fff",
            maxWidth: "14ch",
          }}
        >
          Built for teams who ship
        </h1>
        <p
          data-reveal
          style={{
            margin: 0,
            fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.78)",
            maxWidth: "52ch",
          }}
        >
          Product utilities from Saqrih and TechEyrie—focused on real delivery
          workflows, not slideware. Start with Eyrie Canvas for visual review on
          live pages.
        </p>
      </div>
    </section>
  );
}