"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroScrollDownIndicator, { defaultHeroScrollDownOnClick } from "../icomat1/HeroScrollDownIndicator";
import { useCaseStudyGsap } from "../../lib/useCaseStudyGsap";

gsap.registerPlugin(ScrollTrigger);

function MetaColumn({ label, items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <p
        style={{
          fontWeight: 700,
          fontSize: "clamp(0.78rem, 0.95vw, 0.9rem)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
          margin: "0 0 6px 0",
        }}
      >
        {label}
      </p>
      {items.map((item) => (
        <p
          key={item}
          style={{
            fontWeight: 300,
            fontSize: "clamp(0.88rem, 1.02vw, 1rem)",
            color: "rgba(255,255,255,0.92)",
            lineHeight: 1.55,
            margin: 0,
          }}
        >
          {item}
        </p>
      ))}
    </div>
  );
}

export default function CaseStudyHeroSection({ caseStudy }) {
  const headingRef = useRef(null);
  const bodyRef = useRef(null);
  const mockupRef = useRef(null);
  const metaBarRef = useRef(null);

  useCaseStudyGsap(() => {
    [headingRef, bodyRef, mockupRef, metaBarRef].forEach((ref, i) => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: i === 0 ? 0 : 24, x: i === 0 ? -32 : 0 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.85,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        },
      );
    });
  }, [caseStudy.slug]);

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#162D24",
        paddingBottom: "clamp(28px, 4vw, 52px)",
      }}
    >
      <section
        style={{
          width: "100%",
          backgroundColor: "#162D24",
          padding:
            "clamp(64px, 8vw, 112px) clamp(24px, 6vw, 96px) clamp(96px, 12vw, 148px)",
          overflow: "visible",
          position: "relative",
        }}
      >
        <div
          className="cs-hero-inner"
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: "clamp(40px, 5vw, 72px)",
          }}
        >
          <div
            style={{
              flex: "0 0 40%",
              display: "flex",
              flexDirection: "column",
              gap: "clamp(20px, 2.4vw, 32px)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "rgba(197, 233, 56, 0.85)",
              }}
            >
              {caseStudy.toolMeta?.heroEyebrow ?? "Case Study"}
            </p>
            <h1
              ref={headingRef}
              style={{
                opacity: 0,
                fontWeight: 800,
                fontSize: "clamp(3rem, 6vw, 6rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: "rgba(255,255,255,0.96)",
                margin: 0,
              }}
            >
              {caseStudy.heroTitle}
            </h1>
            <p
              ref={bodyRef}
              style={{
                opacity: 0,
                fontSize: "clamp(1.05rem, 1.4vw, 1.3rem)",
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.82,
                margin: 0,
                maxWidth: "540px",
              }}
            >
              {caseStudy.heroIntro}
            </p>
            {caseStudy.toolMeta?.primaryCta ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  alignItems: "center",
                }}
              >
                {caseStudy.toolMeta.primaryCta.external ? (
                  <a
                    href={caseStudy.toolMeta.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "13px 24px",
                      borderRadius: "999px",
                      background: "#d4ff6a",
                      color: "#162D24",
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    {caseStudy.toolMeta.primaryCta.label}
                  </a>
                ) : (
                  <Link
                    href={caseStudy.toolMeta.primaryCta.href}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "13px 24px",
                      borderRadius: "999px",
                      background: "#d4ff6a",
                      color: "#162D24",
                      fontSize: "0.92rem",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    {caseStudy.toolMeta.primaryCta.label}
                  </Link>
                )}
                {caseStudy.toolMeta.secondaryCta ? (
                  caseStudy.toolMeta.secondaryCta.external ? (
                    <a
                      href={caseStudy.toolMeta.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "12px 22px",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.22)",
                        color: "#ffffff",
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      {caseStudy.toolMeta.secondaryCta.label}
                    </a>
                  ) : (
                    <Link
                      href={caseStudy.toolMeta.secondaryCta.href}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "12px 22px",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.22)",
                        color: "#ffffff",
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      {caseStudy.toolMeta.secondaryCta.label}
                    </Link>
                  )
                ) : null}
              </div>
            ) : caseStudy.domain && caseStudy.siteUrl ? (
              <a
                href={caseStudy.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  width: "fit-content",
                  padding: "12px 22px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.22)",
                  color: "#ffffff",
                  fontSize: "0.92rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Visit {caseStudy.domain}
              </a>
            ) : null}
          </div>

          <div ref={mockupRef} style={{ opacity: 0, flex: "1 1 0", minWidth: 0 }}>
            <div
              style={{
                backgroundColor: "#1E3A30",
                borderRadius: "clamp(22px, 2.8vw, 36px)",
                padding: "clamp(18px, 2.4vw, 28px)",
                boxShadow: "0 32px 80px rgba(0, 0, 0, 0.32)",
              }}
            >
              <Image
                src={caseStudy.images.hero}
                alt={
                  caseStudy.images.heroAlt ??
                  `${caseStudy.name} product screenshots and responsive mockups`
                }
                width={1600}
                height={1200}
                priority
                sizes="(max-width: 900px) 100vw, 55vw"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "clamp(12px, 1.4vw, 18px)",
                }}
              />
            </div>
          </div>
        </div>

        <HeroScrollDownIndicator onClick={defaultHeroScrollDownOnClick} />
      </section>

      <div
        className="cs-meta-wrapper"
        style={{
          width: "80%",
          minWidth: "320px",
          margin: "clamp(-60px, -5.5vw, -76px) auto 0",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          ref={metaBarRef}
          style={{
            opacity: 0,
            backgroundColor: "#1F4638",
            borderRadius: "clamp(16px, 2vw, 24px)",
            padding: "clamp(32px, 4vw, 52px) clamp(32px, 4vw, 56px)",
            boxShadow: "0 16px 48px rgba(27, 71, 50, 0.34)",
          }}
        >
          <div
            className="cs-meta-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "clamp(20px, 3vw, 40px)",
            }}
          >
            <MetaColumn label="Industry" items={caseStudy.meta.industry} />
            <MetaColumn label="Services" items={caseStudy.meta.services} />
            <MetaColumn label="Milestones" items={caseStudy.meta.milestones} />
            <MetaColumn label="Timeline" items={caseStudy.meta.timeline} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cs-hero-inner { flex-direction: column !important; }
          .cs-hero-inner > div:first-child { flex: none !important; width: 100% !important; }
          .cs-meta-wrapper { width: 90% !important; }
        }
        @media (max-width: 620px) {
          .cs-meta-wrapper { width: calc(100% - 48px) !important; }
          .cs-meta-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 380px) {
          .cs-meta-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
