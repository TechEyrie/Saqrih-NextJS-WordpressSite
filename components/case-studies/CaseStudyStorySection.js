"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCaseStudyGsap } from "../../lib/useCaseStudyGsap";

gsap.registerPlugin(ScrollTrigger);

const STORY_COLUMNS = [
  { title: "The challenge", key: "challenge" },
  { title: "Our approach", key: "approach" },
  { title: "What we delivered", key: "outcomes" },
];

const titleStyle = {
  margin: 0,
  color: "#ffffff",
  fontSize: "clamp(1.2rem, 1.6vw, 1.45rem)",
  fontWeight: 700,
  letterSpacing: "-0.02em",
  lineHeight: 1.28,
};

const listStyle = {
  margin: 0,
  padding: 0,
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "clamp(14px, 1.5vw, 18px)",
  color: "rgba(255,255,255,0.78)",
  fontSize: "clamp(0.98rem, 1.08vw, 1.06rem)",
  lineHeight: 1.68,
};

function StoryList({ items }) {
  return (
    <ul style={listStyle}>
      {items.map((item) => (
        <li
          key={item}
          style={{
            display: "grid",
            gridTemplateColumns: "8px 1fr",
            columnGap: "12px",
            alignItems: "start",
          }}
        >
          <span
            aria-hidden
            style={{
              width: "6px",
              height: "6px",
              marginTop: "0.55em",
              borderRadius: "50%",
              background: "rgba(197, 233, 56, 0.88)",
              justifySelf: "center",
            }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StoryColumnStack({ title, items }) {
  return (
    <div className="cs-story-stack-col">
      <h3 style={titleStyle}>{title}</h3>
      <StoryList items={items} />
    </div>
  );
}

export default function CaseStudyStorySection({ caseStudy }) {
  const sectionRef = useRef(null);
  const { story } = caseStudy;

  useCaseStudyGsap(() => {
    gsap.utils.toArray(".cs-story-block", sectionRef.current).forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.05,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });
  }, [caseStudy.slug], sectionRef);

  return (
    <section
      ref={sectionRef}
      style={{
        width: "100%",
        backgroundColor: "#162D24",
        padding: "clamp(80px, 10vw, 120px) clamp(24px, 6vw, 96px)",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        <div className="cs-story-block" style={{ marginBottom: "clamp(48px, 6vw, 72px)" }}>
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(197, 233, 56, 0.85)",
            }}
          >
            About the client
          </p>
          <h2
            style={{
              margin: "0 0 clamp(18px, 2vw, 24px)",
              color: "#ffffff",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
            }}
          >
            {story.storyHeading}
          </h2>
          <p
            style={{
              margin: 0,
              maxWidth: "72ch",
              color: "rgba(255,255,255,0.78)",
              fontSize: "clamp(1.02rem, 1.15vw, 1.12rem)",
              lineHeight: 1.8,
            }}
          >
            {story.clientOverview}
          </p>
        </div>

        <div className="cs-story-matrix cs-story-block">
          {STORY_COLUMNS.map((col) => (
            <h3 key={`t-${col.key}`} className="cs-story-matrix-title" style={titleStyle}>
              {col.title}
            </h3>
          ))}
          {STORY_COLUMNS.map((col) => (
            <StoryList key={`l-${col.key}`} items={story[col.key]} />
          ))}
        </div>

        <div className="cs-story-stacks cs-story-block">
          {STORY_COLUMNS.map((col) => (
            <StoryColumnStack key={col.key} title={col.title} items={story[col.key]} />
          ))}
        </div>

        {story.quote ? (
          <blockquote
            className="cs-story-block"
            style={{
              margin: "clamp(56px, 7vw, 80px) 0 0",
              padding: "clamp(28px, 3.2vw, 40px)",
              borderRadius: "clamp(18px, 2vw, 24px)",
              backgroundColor: "#1F4638",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "rgba(255,255,255,0.9)",
                fontSize: "clamp(1.05rem, 1.25vw, 1.2rem)",
                lineHeight: 1.75,
                fontStyle: "italic",
              }}
            >
              {story.quote}
            </p>
            {story.quoteAuthor ? (
              <footer
                style={{
                  marginTop: "clamp(16px, 2vw, 20px)",
                  color: "rgba(197, 233, 56, 0.9)",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {story.quoteAuthor}
              </footer>
            ) : null}
          </blockquote>
        ) : null}
      </div>

      <style>{`
        .cs-story-matrix {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: clamp(32px, 4vw, 48px);
          row-gap: clamp(18px, 2.2vw, 24px);
          width: 100%;
        }
        .cs-story-matrix-title {
          min-height: 2.65em;
          align-self: start;
        }
        .cs-story-stacks {
          display: none;
        }
        @media (max-width: 960px) {
          .cs-story-matrix {
            display: none;
          }
          .cs-story-stacks {
            display: flex;
            flex-direction: column;
            gap: clamp(36px, 5vw, 48px);
          }
          .cs-story-stack-col {
            display: flex;
            flex-direction: column;
            gap: clamp(16px, 2vw, 22px);
          }
        }
      `}</style>
    </section>
  );
}