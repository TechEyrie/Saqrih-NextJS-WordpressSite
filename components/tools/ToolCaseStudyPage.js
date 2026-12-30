"use client";

import { useEffect } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { installLenisInPageAnchors } from "../../lib/lenisInPageAnchors";
import { scheduleScrollReset } from "../../lib/scrollRestoration";
import { notifyScrollReady } from "../../lib/useCaseStudyGsap";
import CTASection from "../icomat1/CTASection";
import EndToEndSection from "../icomat1/EndToEndSection";
import FooterSection from "../icomat1/FooterSection";
import Header from "../icomat1/Header";
import ToolCaseStudyHeroSection from "./ToolCaseStudyHeroSection";
import CaseStudyStorySection from "../case-studies/CaseStudyStorySection";
import CaseStudyShowcaseSection from "../case-studies/CaseStudyShowcaseSection";
import CaseStudyDeviceGallerySection from "../case-studies/CaseStudyDeviceGallerySection";
import ToolCaseStudyExtras from "./ToolCaseStudyExtras";

gsap.registerPlugin(ScrollTrigger);

const LIME = "#d4ff6a";

function resolveLaunchHref(tool) {
  const fromMeta = tool?.externalUrl;
  if (fromMeta?.startsWith("http")) return { href: fromMeta, external: true };
  if (fromMeta) return { href: fromMeta, external: false };
  return { href: "/contact", external: false };
}

const SCOPEBOARD_LAUNCH_COPY = {
  eyebrow: "Ready to replace spreadsheet ping-pong?",
  title: "Open Scopeboard and build your first priced board",
  body: "Sign up, create a workspace, and run Must / Nice / Out negotiation on one server-priced board, then lock and send a proposal link.",
};

const EYRIE_CANVAS_LAUNCH_COPY = {
  eyebrow: "Try it on a real URL",
  title: "Open Eyrie Canvas and pin feedback on staging",
  body: "Launch the review layer on your site, share a link with stakeholders, and keep comments anchored to the live page, not another screenshot thread.",
};

const PROPOSAL_STUDIO_LAUNCH_COPY = {
  eyebrow: "Write on a real page",
  title: "Open Proposal Studio and ship an A4 proposal",
  body: "Draft on a true A4 canvas, send a client link they can read without logins, and keep scope and pricing in one polished document, not another deck export.",
};

const TICKETING_APP_LAUNCH_COPY = {
  eyebrow: "Portal for clients, board for your team",
  title: "Open Saqrih and run tasks, tickets, and the client portal",
  body: "Triage support work, deliver on tasks and projects, and let clients raise requests and approve completed work in their branded portal, not in your internal sidebar.",
};

function resolveLaunchCopy(tool, launchCta) {
  if (launchCta?.title || launchCta?.body || launchCta?.eyebrow) {
    return {
      eyebrow: launchCta.eyebrow ?? "Ready when you are",
      title: launchCta.title ?? (tool?.name ? `Launch ${tool.name}` : "Get started"),
      body: launchCta.body ?? "",
    };
  }
  if (tool?.slug === "eyrie-canvas") return EYRIE_CANVAS_LAUNCH_COPY;
  if (tool?.slug === "scopeboard") return SCOPEBOARD_LAUNCH_COPY;
  if (tool?.slug === "proposal-tool") return PROPOSAL_STUDIO_LAUNCH_COPY;
  if (tool?.slug === "ticketing-app") return TICKETING_APP_LAUNCH_COPY;
  return {
    eyebrow: "Ready when you are",
    title: tool?.name ? `Launch ${tool.name}` : "Get in touch",
    body: "",
  };
}

function ToolLaunchCtaBand({ tool, launchCta }) {
  const { href, external } = resolveLaunchHref(tool);
  const label = tool?.name ? `Launch ${tool.name}` : "Get in touch";
  const copy = resolveLaunchCopy(tool, launchCta);

  const linkStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "clamp(14px, 2vw, 18px) clamp(28px, 4vw, 40px)",
    borderRadius: "999px",
    background: LIME,
    color: "#162D24",
    fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
    fontWeight: 700,
    textDecoration: "none",
    border: "none",
    cursor: "pointer",
  };

  return (
    <section
      data-header="dark"
      style={{
        padding: "clamp(56px, 8vw, 88px) clamp(20px, 5vw, 48px)",
        background: "linear-gradient(135deg, #1F4638 0%, #162D24 55%, #0f1f19 100%)",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <p
          style={{
            margin: "0 0 12px",
            fontSize: "0.72rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(200,240,74,0.85)",
            fontWeight: 600,
          }}
        >
          {copy.eyebrow}
        </p>
        <h2
          style={{
            margin: "0 0 16px",
            fontSize: "clamp(1.65rem, 3vw, 2.25rem)",
            color: "#fff",
            fontWeight: 700,
            lineHeight: 1.2,
          }}
        >
          {copy.title}
        </h2>
        {copy.body ? (
          <p
            style={{
              margin: "0 0 clamp(28px, 4vw, 36px)",
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.65,
              fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
            }}
          >
            {copy.body}
          </p>
        ) : (
          <div style={{ marginBottom: "clamp(28px, 4vw, 36px)" }} aria-hidden />
        )}
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            {label}
            <span aria-hidden>→</span>
          </a>
        ) : (
          <Link href={href} style={linkStyle}>
            {label}
            <span aria-hidden>→</span>
          </Link>
        )}
      </div>
    </section>
  );
}

const BENTO_FIRST_SLUGS = new Set([
  "scopeboard",
  "eyrie-canvas",
  "proposal-tool",
  "ticketing-app",
]);

export default function ToolCaseStudyPage({ tool, caseStudy, pageKey = "tools" }) {
  const bentoFirst = BENTO_FIRST_SLUGS.has(tool.slug);
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hasHash = Boolean(window.location.hash);
    if (!hasHash) scheduleScrollReset();

    let lenis = null;
    let onTick = null;
    let teardownAnchors = () => {};
    let mounted = true;
    const timeouts = [];

    const refresh = () => {
      if (mounted) ScrollTrigger.refresh();
    };

    const initLenis = () => {
      if (!mounted) return;

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 1.5,
        infinite: false,
      });

      onTick = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", () => ScrollTrigger.update());
      window.__lenis = lenis;
      teardownAnchors = installLenisInPageAnchors(lenis, {
        root: document.getElementById("main-content") ?? document,
      });
      refresh();
      notifyScrollReady();
    };

    timeouts.push(window.setTimeout(initLenis, 80));
    [200, 400, 1200, 2000].forEach((ms) => {
      timeouts.push(
        window.setTimeout(() => {
          refresh();
          if (ms >= 1200) notifyScrollReady();
        }, ms),
      );
    });

    const observer = new MutationObserver(() => {
      if (!document.body.dataset.routeLoading) {
        refresh();
        notifyScrollReady();
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-route-loading"],
    });

    return () => {
      mounted = false;
      timeouts.forEach((id) => window.clearTimeout(id));
      observer.disconnect();
      if (onTick) gsap.ticker.remove(onTick);
      teardownAnchors();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (window.__lenis === lenis) window.__lenis = null;
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="icomat1-laygrotesk">
      <style jsx global>{`
        html,
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <Header />
      <main id="main-content">
        <ToolCaseStudyHeroSection caseStudy={caseStudy} />
        {bentoFirst ? <ToolCaseStudyExtras slug={tool.slug} variant="bento-only" /> : null}
        <CaseStudyStorySection caseStudy={caseStudy} />
        <CaseStudyShowcaseSection caseStudy={caseStudy} />
        {caseStudy.gallery?.length ? (
          <CaseStudyDeviceGallerySection caseStudy={caseStudy} />
        ) : null}
        <ToolCaseStudyExtras slug={tool.slug} variant={bentoFirst ? "rest" : "full"} />
        <ToolLaunchCtaBand tool={tool} launchCta={caseStudy.toolMeta?.launchCta} />
        <EndToEndSection pageKey={pageKey} />
        <CTASection />
        <FooterSection />
      </main>
    </div>
  );
}