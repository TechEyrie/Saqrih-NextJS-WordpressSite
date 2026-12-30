"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCaseStudyGsap } from "../../lib/useCaseStudyGsap";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudyShowcaseSection({ caseStudy, equalLayout = true }) {
  const cardRefs = useRef([]);
  const showcase = caseStudy.showcase ?? {};

  useCaseStudyGsap(() => {
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        },
      );
    });
  }, [caseStudy.slug]);

  const defaultCards = [
    {
      label: "Desktop experience",
      image: caseStudy.images.desktop,
      bg: "#1E3A30",
      objectFit: "contain",
    },
    {
      label: "Laptop & tablet views",
      image: caseStudy.images.laptop,
      bg: "#1F4638",
      objectFit: "contain",
    },
    {
      label: "Mobile-first layouts",
      image: caseStudy.images.mobileWhite,
      bg: "#1F4638",
      objectFit: "contain",
    },
  ];

  const cards =
    showcase.deviceCards?.length > 0
      ? showcase.deviceCards.map((card) => ({
          label: card.label,
          image: card.image ?? caseStudy.images[card.imageKey],
          bg: card.bg ?? "#1F4638",
          objectFit: card.objectFit ?? "contain",
        }))
      : defaultCards;

  return (
    <section
      style={{
        width: "100%",
        backgroundColor: "#162D24",
        padding: "clamp(64px, 8vw, 112px) clamp(24px, 6vw, 96px)",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1600px", margin: "0 auto" }}>
        <div style={{ marginBottom: "clamp(32px, 4vw, 48px)", maxWidth: "640px" }}>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(197, 233, 56, 0.85)",
            }}
          >
            {showcase.eyebrow ?? "Responsive delivery"}
          </p>
          <h2
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
            }}
          >
            {showcase.title ?? "Built to look sharp on every screen"}
          </h2>
        </div>

        <div
          className="cs-showcase-grid"
          style={{
            display: "grid",
            gridTemplateColumns: equalLayout ? "repeat(3, 1fr)" : "1.2fr 1fr 0.85fr",
            gap: "clamp(18px, 2vw, 28px)",
            alignItems: "stretch",
          }}
        >
          {cards.map((card, i) => (
            <article
              key={card.label}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{
                opacity: 0,
                backgroundColor: card.bg,
                borderRadius: "clamp(20px, 2.5vw, 32px)",
                padding: "clamp(22px, 2.6vw, 34px)",
                display: "flex",
                flexDirection: "column",
                gap: "clamp(14px, 1.6vw, 18px)",
                minHeight: equalLayout ? "auto" : i === 0 ? "clamp(420px, 48vw, 620px)" : "auto",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "rgba(255,255,255,0.72)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {card.label}
              </p>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  borderRadius: "clamp(12px, 1.4vw, 18px)",
                  minHeight: equalLayout ? "min(360px, 38vw)" : undefined,
                  maxHeight: equalLayout ? "440px" : undefined,
                }}
              >
                <img
                  src={card.image}
                  alt={card.label}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: equalLayout ? "100%" : undefined,
                    objectFit: card.objectFit ?? "contain",
                    display: "block",
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cs-showcase-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
