"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Montserrat } from "next/font/google";

import Header from "../icomat1/Header";
import FooterSection from "../icomat1/FooterSection";
import SubServiceFAQ from "../services/subpage/SubServiceFAQ";
import { revealElements } from "../../lib/useRevealOnView";

gsap.registerPlugin(ScrollTrigger);

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const LIME = "#d4ff6a";
const BG = "#162D24";

function SectionShell({ id, children, style }) {
  return (
    <section
      id={id}
      style={{
        padding: "clamp(56px, 8vw, 96px) clamp(20px, 5vw, 48px)",
        background: BG,
        ...style,
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function RevealBlock({ children, className }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const nodes = ref.current.querySelectorAll("[data-reveal]");
    if (!nodes.length) return revealElements(ref.current, { y: 20 });
    return revealElements(Array.from(nodes), { y: 20, stagger: 0.05 });
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

function PrimaryCta({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(14px, 2vw, 16px) clamp(24px, 3vw, 32px)",
        borderRadius: "999px",
        background: LIME,
        color: BG,
        fontWeight: 600,
        fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
        textDecoration: "none",
      }}
    >
      {label}
    </a>
  );
}

/**
 * @param {{
 *   tool: import('../../lib/tools/toolsRegistry').ToolEntry;
 *   detail: import('../../lib/tools/eyrieCanvasTool').EyrieCanvasDetail;
 * }} props
 */
export default function ToolDetailPage({ tool, detail }) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let lenis = null;
    let tickerFn = null;
    let cancelled = false;
    const timers = [];

    const syncTriggers = () => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      ScrollTrigger.update();
    };

    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
    });

    tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    requestAnimationFrame(syncTriggers);
    timers.push(window.setTimeout(syncTriggers, 80));
    timers.push(window.setTimeout(syncTriggers, 400));

    const onResize = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("resize", onResize);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const { hero, overview, audiences, features, steps, useCases, tech, faqs, faqHeading, faqSubtitle, cta } =
    detail;

  return (
    <div
      id="main-content"
      data-theme="dark"
      className={`icomat1-laygrotesk ${montserrat.variable}`}
      style={{ background: BG, minHeight: "100vh", color: "#fff" }}
    >
      <Header quoteOpen={quoteOpen} setQuoteOpen={setQuoteOpen} />

      <SectionShell
        style={{
          paddingTop: "clamp(120px, 16vw, 180px)",
          background:
            "radial-gradient(ellipse 70% 55% at 80% 0%, rgba(212,255,106,0.1), transparent 50%), #162D24",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <RevealBlock>
          <nav data-reveal style={{ marginBottom: "24px", fontSize: "0.85rem" }}>
            <Link href="/tools" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
              Tools
            </Link>
            <span style={{ color: "rgba(255,255,255,0.35)", margin: "0 10px" }}>/</span>
            <span style={{ color: LIME }}>{tool.name}</span>
          </nav>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "clamp(28px, 4vw, 48px)",
              alignItems: "center",
            }}
          >
            <div>
              <p
                data-reveal
                style={{
                  margin: "0 0 12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.16em",
                  fontSize: "0.78rem",
                  color: LIME,
                }}
              >
                {tool.category} · {tool.status}
              </p>
              <h1
                data-reveal
                style={{
                  margin: "0 0 16px",
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  lineHeight: 1.08,
                  fontWeight: 600,
                }}
              >
                {hero.title}
              </h1>
              <p
                data-reveal
                style={{
                  margin: "0 0 28px",
                  fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.78)",
                  maxWidth: "52ch",
                }}
              >
                {hero.lead}
              </p>
              <div data-reveal style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <PrimaryCta href={tool.externalUrl} label={cta.buttonLabel} />
                <Link
                  href="/tools"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "14px 24px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.22)",
                    color: "#fff",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                  }}
                >
                  All tools
                </Link>
              </div>
              <p data-reveal style={{ marginTop: "20px", color: "rgba(255,255,255,0.45)", fontSize: "0.85rem" }}>
                {tool.builtBy}
              </p>
            </div>
            <div
              data-reveal
              style={{
                position: "relative",
                aspectRatio: "16/10",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                background:
                  "linear-gradient(160deg, rgba(212,255,106,0.12), rgba(0,0,0,0.35))",
              }}
            >
              {tool.previewImage ? (
                <Image src={tool.previewImage} alt="" fill sizes="(max-width: 768px) 100vw, 480px" style={{ objectFit: "cover" }} />
              ) : null}
            </div>
          </div>
          <div
            data-reveal
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "20px",
              marginTop: "clamp(40px, 6vw, 64px)",
              paddingTop: "32px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <div style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 600, color: LIME }}>
                  {stat.value}
                </div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.9rem", marginTop: "4px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SectionShell id="overview" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <RevealBlock>
          <h2
            data-reveal
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)",
              fontWeight: 600,
            }}
          >
            {overview.heading}
          </h2>
          {overview.paragraphs.map((p) => (
            <p
              key={p.slice(0, 40)}
              data-reveal
              style={{
                margin: "0 0 18px",
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.7,
                fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
                maxWidth: "72ch",
              }}
            >
              {p}
            </p>
          ))}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
              gap: "16px",
              marginTop: "36px",
            }}
          >
            {audiences.map((a) => (
              <div
                key={a.title}
                data-reveal
                style={{
                  padding: "20px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem", color: LIME }}>{a.title}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.55, fontSize: "0.95rem" }}>
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SectionShell id="features" style={{ background: "#142820" }}>
        <RevealBlock>
          <h2 data-reveal style={{ margin: "0 0 32px", fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)" }}>
            Features
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
              gap: "20px",
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                data-reveal
                style={{
                  padding: "clamp(20px, 2.5vw, 28px)",
                  borderRadius: "14px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.05)",
                }}
              >
                <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>{f.title}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.55, fontSize: "0.95rem" }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SectionShell id="how-it-works">
        <RevealBlock>
          <h2 data-reveal style={{ margin: "0 0 32px", fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)" }}>
            How it works
          </h2>
          <div style={{ display: "grid", gap: "16px" }}>
            {steps.map((s) => (
              <div
                key={s.step}
                data-reveal
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  gap: "clamp(16px, 3vw, 28px)",
                  padding: "clamp(18px, 2.5vw, 24px)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  alignItems: "start",
                }}
              >
                <span style={{ color: LIME, fontWeight: 600, fontSize: "1.1rem" }}>{s.step}</span>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontSize: "1.15rem" }}>{s.title}</h3>
                  <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SectionShell id="use-cases" style={{ background: "#142820" }}>
        <RevealBlock>
          <h2 data-reveal style={{ margin: "0 0 28px", fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)" }}>
            Use cases
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "18px",
            }}
          >
            {useCases.map((u) => (
              <div
                key={u.title}
                data-reveal
                style={{
                  padding: "22px",
                  borderLeft: `3px solid ${LIME}`,
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>{u.title}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.55, fontSize: "0.95rem" }}>
                  {u.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SectionShell id="tech">
        <RevealBlock>
          <h2 data-reveal style={{ margin: "0 0 12px", fontSize: "clamp(1.75rem, 3.5vw, 2.4rem)" }}>
            {tech.heading}
          </h2>
          <p
            data-reveal
            style={{ margin: "0 0 28px", color: "rgba(255,255,255,0.75)", maxWidth: "60ch", lineHeight: 1.65 }}
          >
            {tech.intro}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: "18px",
            }}
          >
            {tech.principles.map((p) => (
              <div
                key={p.title}
                data-reveal
                style={{
                  padding: "22px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <h3 style={{ margin: "0 0 8px", color: LIME, fontSize: "1.05rem" }}>{p.title}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,0.72)", lineHeight: 1.55, fontSize: "0.95rem" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </SectionShell>

      <SubServiceFAQ faqs={faqs} heading={faqHeading} subtitle={faqSubtitle} />

      <SectionShell
        id="cta"
        style={{
          textAlign: "center",
          background:
            "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(212,255,106,0.15), transparent 60%), #162D24",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <RevealBlock>
          <h2
            data-reveal
            style={{
              margin: "0 0 16px",
              fontSize: "clamp(1.75rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
            }}
          >
            {cta.heading}
          </h2>
          <p
            data-reveal
            style={{
              margin: "0 auto 28px",
              maxWidth: "48ch",
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.65,
              fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
            }}
          >
            {cta.lead}
          </p>
          <div data-reveal>
            <PrimaryCta href={tool.externalUrl} label={cta.buttonLabel} />
          </div>
        </RevealBlock>
      </SectionShell>

      <FooterSection />
    </div>
  );
}