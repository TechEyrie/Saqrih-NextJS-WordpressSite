"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCaseStudyGsap } from "../../lib/useCaseStudyGsap";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudyDeviceGallerySection({ caseStudy }) {
  const sectionRef = useRef(null);
  const galleryTitle =
    caseStudy.showcase?.galleryTitle ?? `${caseStudy.name} across devices`;
  const defaultFrameBg = caseStudy.galleryFrameBg ?? "transparent";

  useCaseStudyGsap(() => {
    gsap.utils.toArray(".cs-gallery-item", sectionRef.current).forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
    });
  }, [caseStudy.slug], sectionRef);

  const featured = caseStudy.gallery.filter((item) => item.featured);
  const rest = caseStudy.gallery.filter((item) => !item.featured);
  const restColumns = rest.length
    ? Math.min(4, Math.max(2, rest.length))
    : 4;
  const featuredOddLastSpansFull =
    featured.length > 0 && featured.length % 2 === 1;
  const featuredGridClass =
    featured.length === 3
      ? "cs-gallery-featured cs-gallery-featured--triple"
      : "cs-gallery-featured";

  return (
    <section
      ref={sectionRef}
      style={{
        width: "100%",
        backgroundColor: "#0f241d",
        padding: "clamp(72px, 9vw, 120px) clamp(24px, 6vw, 96px)",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={{ marginBottom: "clamp(36px, 4.5vw, 56px)", textAlign: "center" }}>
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
            Project gallery
          </p>
          <h2
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {galleryTitle}
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "clamp(18px, 2.2vw, 28px)",
            marginBottom: "clamp(18px, 2.2vw, 28px)",
            alignItems: "stretch",
          }}
          className={featuredGridClass}
        >
          {featured.map((item, index) => {
            const spansFullRow =
              featuredOddLastSpansFull &&
              index === featured.length - 1 &&
              featured.length !== 3;
            return (
            <figure
              key={item.src}
              className="cs-gallery-item"
              style={{
                margin: 0,
                padding: "clamp(16px, 2vw, 24px)",
                borderRadius: "clamp(18px, 2vw, 24px)",
                backgroundColor: "#1A3329",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                ...(spansFullRow ? { gridColumn: "1 / -1" } : null),
              }}
            >
              <div
                style={{
                  borderRadius: "clamp(10px, 1.2vw, 14px)",
                  overflow: "hidden",
                  backgroundColor: item.frameBg ?? defaultFrameBg,
                  aspectRatio: spansFullRow
                    ? item.featuredAspectRatio ?? "3 / 2"
                    : "4 / 3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: 1,
                  maxWidth: spansFullRow ? "min(1100px, 100%)" : undefined,
                  margin: spansFullRow ? "0 auto" : undefined,
                  width: spansFullRow ? "100%" : undefined,
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: item.objectFit ?? "contain",
                    display: "block",
                  }}
                />
              </div>
              {item.caption ? (
                <figcaption
                  style={{
                    marginTop: "12px",
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "0.88rem",
                    lineHeight: 1.5,
                  }}
                >
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          );
          })}
        </div>

        <div
          className="cs-gallery-grid"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${restColumns}, 1fr)`,
            gap: "clamp(14px, 1.6vw, 20px)",
          }}
        >
          {rest.map((item) => (
            <figure
              key={item.src}
              className="cs-gallery-item"
              style={{
                margin: 0,
                padding: "clamp(12px, 1.4vw, 18px)",
                borderRadius: "clamp(14px, 1.6vw, 18px)",
                backgroundColor: "#162D24",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                style={{
                  borderRadius: "clamp(8px, 1vw, 12px)",
                  overflow: "hidden",
                  backgroundColor: item.frameBg ?? defaultFrameBg,
                  aspectRatio: "4 / 3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: item.objectFit ?? "contain",
                    display: "block",
                  }}
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 901px) {
          .cs-gallery-featured--triple {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 900px) {
          .cs-gallery-featured,
          .cs-gallery-featured--triple { grid-template-columns: 1fr !important; }
          .cs-gallery-featured .cs-gallery-item,
          .cs-gallery-featured--triple .cs-gallery-item:last-child {
            grid-column: 1 / -1 !important;
          }
          .cs-gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          .cs-gallery-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
