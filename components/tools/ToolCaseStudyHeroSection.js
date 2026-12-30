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
    <div
      className="tool-cs-meta-col"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        minWidth: 0,
      }}
    >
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
            fontSize: "clamp(0.82rem, 0.95vw, 0.92rem)",
            color: "rgba(255,255,255,0.92)",
            lineHeight: 1.48,
            margin: 0,
            overflowWrap: "break-word",
          }}
        >
          {item}
        </p>
      ))}
    </div>
  );
}

function CtaButton({ cta, primary }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: primary ? "14px 26px" : "12px 24px",
    borderRadius: "999px",
    fontSize: "0.94rem",
    fontWeight: primary ? 700 : 600,
    textDecoration: "none",
  };
  const style = primary
    ? { ...base, background: "#d4ff6a", color: "#162D24" }
  : { ...base, border: "1px solid rgba(255,255,255,0.24)", color: "#ffffff" };

  if (cta.external) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" style={style}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href} style={style}>
      {cta.label}
    </Link>
  );
}

function resolveHeroFrame(images) {
  const frame = images?.heroFrame ?? {};
  return {
    intrinsic: Boolean(frame.intrinsic),
    width: frame.width ?? 1600,
    height: frame.height ?? 1000,
    aspectRatio: frame.aspectRatio ?? "16 / 10",
    minHeight: frame.minHeight,
    objectFit: frame.objectFit ?? "contain",
    objectPosition: frame.objectPosition ?? "center top",
    wellBackground:
      frame.wellBackground ??
      "linear-gradient(180deg, #243d34 0%, #162D24 100%)",
  };
}

export default function ToolCaseStudyHeroSection({ caseStudy }) {
  const headingRef = useRef(null);
  const bodyRef = useRef(null);
  const mockupRef = useRef(null);
  const metaBarRef = useRef(null);
  const { toolMeta } = caseStudy;
  const heroFrame = resolveHeroFrame(caseStudy.images);

  useCaseStudyGsap(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    [headingRef, bodyRef, mockupRef, metaBarRef].forEach((ref, i) => {
      if (!ref.current) return;
      tl.fromTo(
        ref.current,
        { opacity: 0, y: i === 0 ? 16 : 24 },
        { opacity: 1, y: 0, duration: 0.8 },
        i * 0.1,
      );
    });
  }, [caseStudy.slug]);

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#162D24",
        paddingBottom: "clamp(32px, 4.5vw, 56px)",
      }}
    >
      <section
        className="tool-cs-hero"
        style={{
          width: "100%",
          position: "relative",
          overflow: "hidden",
          padding:
            "clamp(72px, 9vw, 120px) clamp(20px, 5vw, 48px) clamp(40px, 6vw, 72px)",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 55% at 72% 18%, rgba(212, 255, 106, 0.12) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 20% 80%, rgba(31, 70, 56, 0.45) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="tool-cs-hero-inner"
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "clamp(36px, 5vw, 56px)",
          }}
        >
          <div
            className="tool-cs-hero-copy"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "clamp(18px, 2.4vw, 28px)",
              maxWidth: "65ch",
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
              {toolMeta?.heroEyebrow ?? "Product tool"}
            </p>
            <h1
              ref={headingRef}
              style={{
                opacity: 0,
                fontWeight: 700,
                fontSize: "clamp(2.1rem, 4.2vw, 3.25rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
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
                fontSize: "clamp(1.05rem, 1.35vw, 1.22rem)",
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.75,
                margin: 0,
                maxWidth: "62ch",
              }}
            >
              {caseStudy.heroIntro}
            </p>
            {toolMeta?.primaryCta ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  alignItems: "center",
                  paddingTop: "4px",
                }}
              >
                <CtaButton cta={toolMeta.primaryCta} primary />
                {toolMeta.secondaryCta ? (
                  <CtaButton cta={toolMeta.secondaryCta} primary={false} />
                ) : null}
              </div>
            ) : null}
          </div>

          <div
            ref={mockupRef}
            className="tool-cs-hero-visual"
            style={{
              opacity: 0,
              width: "100%",
              maxWidth: "1320px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                backgroundColor: "#1E3A30",
                borderRadius: "clamp(20px, 2.5vw, 32px)",
                padding: "clamp(14px, 2vw, 22px)",
                boxShadow: "0 28px 72px rgba(0, 0, 0, 0.35)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  ...(heroFrame.intrinsic
                    ? {}
                    : {
                        aspectRatio: heroFrame.aspectRatio,
                        ...(heroFrame.minHeight != null
                          ? { minHeight: heroFrame.minHeight }
                          : { minHeight: "clamp(280px, 42vw, 520px)" }),
                      }),
                  borderRadius: "clamp(12px, 1.4vw, 18px)",
                  overflow: "hidden",
                  background: heroFrame.wellBackground,
                  lineHeight: 0,
                }}
              >
                {heroFrame.intrinsic ? (
                  <Image
                    src={caseStudy.images.hero}
                    alt={
                      caseStudy.images.heroAlt ??
                      `${caseStudy.name} product screenshots and responsive mockups`
                    }
                    width={heroFrame.width}
                    height={heroFrame.height}
                    priority
                    sizes="(max-width: 900px) 100vw, min(1320px, 96vw)"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                ) : (
                  <Image
                    src={caseStudy.images.hero}
                    alt={
                      caseStudy.images.heroAlt ??
                      `${caseStudy.name} product screenshots and responsive mockups`
                    }
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, min(1320px, 96vw)"
                    style={{
                      objectFit: heroFrame.objectFit,
                      objectPosition: heroFrame.objectPosition,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <HeroScrollDownIndicator onClick={defaultHeroScrollDownOnClick} />
      </section>

      <div
        className="tool-cs-meta-wrapper"
        style={{
          width: "100%",
          maxWidth: "1280px",
          margin: "clamp(-48px, -4vw, -64px) auto 0",
          padding: "0 clamp(20px, 5vw, 48px)",
          position: "relative",
          zIndex: 2,
          boxSizing: "border-box",
        }}
      >
        <div
          ref={metaBarRef}
          style={{
            opacity: 0,
            backgroundColor: "#1F4638",
            borderRadius: "clamp(16px, 2vw, 24px)",
            padding: "clamp(28px, 3.5vw, 44px) clamp(28px, 4vw, 48px)",
            boxShadow: "0 16px 48px rgba(27, 71, 50, 0.34)",
          }}
        >
          <div
            className="tool-cs-meta-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "clamp(20px, 2.8vw, 32px)",
              alignItems: "start",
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
        .tool-cs-meta-col {
          min-width: 0;
        }
        @media (max-width: 900px) {
          .tool-cs-meta-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 520px) {
          .tool-cs-meta-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}