"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import QuotePhoneInput from "../QuotePhoneInput";
import { useMeasuredHeight } from "../../lib/useMeasuredHeight";
import { useHeaderThemeObserver } from "../../lib/useHeaderThemeObserver";
import { validateQuotePayload } from "../../lib/quoteValidation";
import { getToolsForMegaMenu } from "../../lib/tools/toolsRegistry";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: "Our Services", href: "/#solutions", hasMega: true, megaKey: "services" },
  { label: "Our Work", href: "/work" },
  { label: "Tools", href: "/tools", hasMega: true, megaKey: "tools" },
  { label: "About Us", href: "/about-us" },
];

const NAV_MONO_LABEL = {
  fontFamily: "Inter, Arial, sans-serif",
  fontWeight: 200,
  fontStyle: "normal",
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  textRendering: "geometricPrecision",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
};

const SERVICES = [
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="4" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="5" fill="#c8f04a" stroke="none"/>
        <path d="M18 20l1.5 1.5L22 18" stroke="#0a3a1a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Website Design",
    desc: "Custom websites built for performance, clarity, and conversion",
    href: "/services/website-design",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="6" width="22" height="16" rx="2" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9 12l3 3-3 3M14 18h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Web Application Development",
    desc: "Scalable web apps tailored to your workflows and business logic",
    href: "/services/web-application-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <path d="M14 4l2.5 5 5.5.8-4 3.9.95 5.5L14 16.75 9.05 19.2 10 13.7 6 9.8l5.5-.8L14 4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
        <path d="M10 22h8M14 19.5V22" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: "SaaS Development",
    desc: "Product-ready SaaS platforms with secure, multi-tenant architecture",
    href: "/services/saas-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="14" rx="10" ry="6" stroke="currentColor" strokeWidth="1.3"/>
        <ellipse cx="14" cy="14" rx="10" ry="6" stroke="currentColor" strokeWidth="1.3" transform="rotate(60 14 14)"/>
        <ellipse cx="14" cy="14" rx="10" ry="6" stroke="currentColor" strokeWidth="1.3" transform="rotate(120 14 14)"/>
        <circle cx="14" cy="14" r="2" fill="currentColor"/>
      </svg>
    ),
    title: "E-commerce Development",
    desc: "Online stores engineered for speed, checkout, and growth",
    href: "/services/ecommerce-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <rect x="9" y="3" width="10" height="22" rx="2" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M12 5.5h4M14 21.5h.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: "Mobile App Development",
    desc: "Native-feeling mobile experiences that extend your digital product",
    href: "/services/mobile-app-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="11" r="5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M6 24c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="21" cy="10" r="3" fill="#c8f04a"/>
        <path d="M20 10l.8.8L22.2 9" stroke="#0a3a1a" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "CMS & Headless Development",
    desc: "Flexible CMS and headless builds for content teams and modern frontends",
    href: "/services/cms-headless-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M7 8.5C9 11 11.5 12 14 12s5-1 7-3.5M7 19.5C9 17 11.5 16 14 16s5 1 7 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
      </svg>
    ),
    title: "API & Integration Development",
    desc: "Reliable APIs and third-party integrations that keep systems in sync",
    href: "/services/api-integration-development",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M10 12.5c1 2 2.5 3 4 3s3-1 4-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="11" cy="11" r="1" fill="currentColor"/>
        <circle cx="17" cy="11" r="1" fill="currentColor"/>
        <path d="M9 17.5h10M12 20h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="21" cy="7" r="3" fill="#c8f04a" stroke="none"/>
      </svg>
    ),
    title: "AI Automation",
    desc: "Agents, copilots, RAG, and workflow automation for Qatar teams",
    href: "/services/ai-automation",
  },
  {
    icon: (
      <svg width="44" height="44" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M9.5 14c0-2.5 2-4.5 4.5-4.5S18.5 11.5 18.5 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M14 9.5v9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="5" fill="#c8f04a" stroke="none"/>
        <path d="M18 20l1.5 1.5L22 18" stroke="#0a3a1a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "WordPress Development",
    desc: "Custom WordPress design, development, WooCommerce, hosting, and care",
    href: "/services/wordpress-development",
  },
];

// ── Logo color themes ─────────────────────────────────────────
// These are driven by IntersectionObserver watching sections with data-header="light|dark|deep-dark"
// light   → dark charcoal logo (on white/gray sections)
// dark    → logo visible as-is / white (on dark bg sections)
// The logo is a PNG so we use CSS filter to tint it; wordmark color shifts directly

const HEADER_THEMES = {
  dark: {
    // Over dark sections: bright neutral mark/text.
    logoFilter: "brightness(0) invert(1)",
    logoOpacity: 0.95,
    logoBlendMode: "normal",
    wordmarkColor: "#f0f0ee",
    wordmarkGradient: "",
    wordmarkOpacity: 0.95,
  },
  light: {
    // Over light sections: charcoal mark/text.
    logoFilter: "brightness(0) saturate(100%) invert(12%) sepia(8%) saturate(328%) hue-rotate(8deg) brightness(98%) contrast(90%)",
    logoOpacity: 0.72,
    logoBlendMode: "multiply",
    wordmarkColor: "#54595e",
    wordmarkGradient: "",
    wordmarkOpacity: 0.78,
  },
  media: {
    // Over vivid media/gradients: warm metallic tint similar to reference.
    logoFilter: "brightness(0) saturate(100%) invert(67%) sepia(10%) saturate(1024%) hue-rotate(355deg) brightness(95%) contrast(89%)",
    logoOpacity: 0.92,
    logoBlendMode: "screen",
    wordmarkColor: "#b4a47d",
    wordmarkGradient: "linear-gradient(115deg, #a89467 0%, #c2b188 45%, #8b7b57 100%)",
    wordmarkOpacity: 0.9,
  },
  adaptive: {
    // Mixed/split backgrounds in the same section (e.g. CTA transitions):
    // use blend-driven auto-contrast so mark stays visible over light and dark.
    logoFilter: "brightness(0) invert(1)",
    logoOpacity: 0.98,
    logoBlendMode: "difference",
    wordmarkColor: "#ffffff",
    wordmarkGradient: "",
    wordmarkOpacity: 0.98,
    wordmarkBlendMode: "difference",
  },
};

// Keep navigation controls visually fixed; only logo + wordmark shift by section.
const HEADER_CONTROLS = {
  navLinkColor: "rgba(255,255,255,0.82)",
  ctaBg: "#ffffff",
  ctaColor: "#0a0a09",
  ctaBorder: "#ffffff",
  burgerColor: "rgba(255,255,255,0.82)",
};

/** Fixed header bar height — keep mega menu + theme sampling in sync */
const HEADER_BAR_HEIGHT = 80;

function BrandLogo({ height = "30px", logoFilter = "none", logoOpacity = 1, logoBlendMode = "normal" }) {
  return (
    <img
      src="/logo/Saqrih_real_logo.png"
      alt="Saqrih"
      style={{
        height,
        width: "auto",
        objectFit: "contain",
        filter: logoFilter,
        opacity: logoOpacity,
        mixBlendMode: logoBlendMode,
        transition: "filter 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1), mix-blend-mode 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    />
  );
}

function BrandWordmark({ color = "#f8f8f8", gradient = "", opacity = 1, blendMode = "normal" }) {
  return (
    <span style={{
      fontFamily: "Inter, Arial, sans-serif",
      fontWeight: 600,
      fontSize: "1.8rem",
      letterSpacing: "0.06em",
      color: gradient ? "transparent" : color,
      backgroundImage: gradient || "none",
      backgroundClip: gradient ? "text" : "border-box",
      WebkitBackgroundClip: gradient ? "text" : "border-box",
      lineHeight: 1,
      opacity,
      mixBlendMode: blendMode,
      userSelect: "none",
      transition: "color 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1), background-image 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
    }}>
      Saqrih
    </span>
  );
}

const QUOTE_COMPANY = {
  cr: "257569",
  vat: "5007190226",
  phone: "+974 5992 9039",
  phoneHref: "tel:+97459929039",
  address: "No 16, Al Meena St, Doha",
};

function QuoteDrawer({ open, onClose }) {
  const overlayRef = useRef(null);
  const drawerRef  = useRef(null);
  const tlRef      = useRef(null);
  const [portalTarget, setPortalTarget] = useState(null);

  useLayoutEffect(() => {
    setPortalTarget(document.body);
  }, []);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    project: "",
    website: "",
  });
  const [focused,   setFocused]   = useState(null);
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending,   setSending]   = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { ok, fieldErrors, values } = validateQuotePayload(form);
    if (!ok) { setErrors(fieldErrors); return; }
    setErrors({});
    setSubmitError("");
    setSending(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          company: values.company,
          project: values.project,
          website: values.website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        throw new Error(data.error || "Could not send your message.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => { const n = { ...er }; delete n[field]; return n; });
  };

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          project: "",
          website: "",
        });
        setErrors({});
        setSubmitted(false);
        setSending(false);
        setSubmitError("");
        setFocused(null);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const drawer  = drawerRef.current;
    if (!overlay || !drawer) return;
    tlRef.current?.kill();
    tlRef.current = gsap.timeline();
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (open) {
      gsap.set(overlay, { display: "block" });
      gsap.set(drawer, { display: "flex", clearProps: "transform" });
      if (isMobile) {
        gsap.set(drawer, { x: 0, y: "100%" });
        tlRef.current
          .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0)
          .fromTo(drawer, { y: "100%" }, { y: "0%", duration: 0.5, ease: "power4.out" }, 0);
      } else {
        gsap.set(drawer, { x: "110%", y: 0 });
        tlRef.current
          .fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 0)
          .fromTo(drawer, { x: "110%" }, { x: "0%", duration: 0.58, ease: "power4.out" }, 0);
      }
    } else if (isMobile) {
      tlRef.current
        .to(drawer, { y: "100%", duration: 0.42, ease: "power4.inOut" }, 0)
        .to(overlay, { opacity: 0, duration: 0.38, ease: "power2.in" }, 0.05)
        .set([overlay, drawer], { display: "none", clearProps: "transform" });
    } else {
      tlRef.current
        .to(drawer, { x: "110%", duration: 0.45, ease: "power4.inOut" }, 0)
        .to(overlay, { opacity: 0, duration: 0.38, ease: "power2.in" }, 0.05)
        .set([overlay, drawer], { display: "none", clearProps: "transform" });
    }
    return () => tlRef.current?.kill();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lenis captures wheel on the page; keep slow, smooth scroll inside the drawer.
  useEffect(() => {
    if (!open) return;
    const panel = drawerRef.current;
    if (!panel) return;
    const scroller = panel.querySelector(".quote-scroll-inner");
    if (!scroller) return;

    const WHEEL_SCALE = 0.32;
    const EASE = 0.085;
    let target = scroller.scrollTop;
    let current = scroller.scrollTop;
    let rafId = 0;

    const clamp = (value) => {
      const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      return Math.max(0, Math.min(max, value));
    };

    const tick = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.35) {
        current = target;
        scroller.scrollTop = current;
        rafId = 0;
        return;
      }
      scroller.scrollTop = current;
      rafId = requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (scroller.scrollHeight <= scroller.clientHeight) return;

      // Sync if user dragged the scrollbar mid-momentum.
      if (Math.abs(scroller.scrollTop - current) > 1) {
        current = scroller.scrollTop;
        target = scroller.scrollTop;
      }

      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      target = clamp(target + delta * WHEEL_SCALE);
      startTick();
    };

    const onScroll = () => {
      // Keep targets aligned when scrollbar is dragged.
      if (!rafId) {
        current = scroller.scrollTop;
        target = scroller.scrollTop;
      }
    };

    scroller.addEventListener("wheel", onWheel, { passive: false });
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("wheel", onWheel);
      scroller.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [open]);

  const fieldStyle = (name, isTextarea = false) => ({
    width: "100%",
    background: focused === name ? "rgba(200,240,74,0.05)" : "rgba(255,255,255,0.04)",
    border: `1px solid ${
      errors[name]     ? "rgba(255,90,70,0.55)"  :
      focused === name ? "rgba(200,240,74,0.35)"  :
                         "rgba(255,255,255,0.1)"
    }`,
    borderRadius: "10px",
    padding: isTextarea ? "15px 17px" : "13px 17px",
    color: "#f8f8f4",
    fontSize: "0.875rem",
    fontFamily: "Inter, Arial, sans-serif",
    fontWeight: 300,
    lineHeight: isTextarea ? 1.65 : 1,
    outline: "none",
    resize: isTextarea ? "none" : undefined,
    minHeight: isTextarea ? "120px" : undefined,
    transition: "border-color 0.25s, background 0.25s",
    caretColor: "#c8f04a",
    boxSizing: "border-box",
    display: "block",
  });

  const labelStyle = {
    display: "block",
    color: "rgba(255,255,255,0.4)",
    fontSize: "0.62rem",
    fontFamily: "Inter, Arial, sans-serif",
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: "8px",
  };

  const errorStyle = {
    display: "block",
    color: "rgba(255,100,80,0.9)",
    fontSize: "0.64rem",
    fontFamily: "Inter, Arial, sans-serif",
    fontWeight: 400,
    marginTop: "5px",
    letterSpacing: "0.03em",
  };

  const drawerUi = (
    <>
      <div
        ref={overlayRef}
        className="quote-drawer-overlay"
        onClick={onClose}
        style={{
          display: "none",
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      />

      <div
        ref={drawerRef}
        className="quote-drawer-panel"
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        style={{
          display: "none",
          position: "fixed",
          flexDirection: "column",
          background: "linear-gradient(160deg, #162D24 0%, #162D24 50%, #1B4732 100%)",
          border: "1px solid rgba(200,240,74,0.12)",
          boxShadow: `
            0 32px 80px rgba(0,0,0,0.55),
            0 0 0 1px rgba(255,255,255,0.04),
            inset 0 1px 0 rgba(255,255,255,0.06)
          `,
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute",
          bottom: "-60px", right: "-40px",
          width: "320px", height: "320px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,240,74,0.09) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        <div
          className="quote-scroll-inner"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            overscrollBehavior: "contain",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="quote-drawer-header" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}>
            <BrandLogo height="39px" />
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                width: "32px", height: "32px",
                borderRadius: "30%",
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                color: "rgba(255,255,255,0.45)",
                fontSize: "0.75rem",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
                transition: "background 0.2s, color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(200,240,74,0.12)";
                e.currentTarget.style.color = "#c8f04a";
                e.currentTarget.style.borderColor = "rgba(200,240,74,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              }}
            >✕</button>
          </div>

          <div className="quote-drawer-intro" style={{ flexShrink: 0 }}>
            <h2 className="quote-drawer-title" style={{
              color: "#f8f8f4",
              fontSize: "clamp(1.9rem, 3vw, 2.6rem)",
              fontWeight: 300,
              fontFamily: "'Yantramanav', Inter, Arial, sans-serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              margin: "0 0 10px",
            }}>
              Get a quote
            </h2>
            <p style={{
              color: "rgba(255,255,255,0.38)",
              fontSize: "0.8rem",
              fontFamily: "Inter, Arial, sans-serif",
              fontWeight: 300,
              lineHeight: 1.7,
              margin: "0 0 22px",
              maxWidth: "36ch",
            }}>
              Tell us about your project and we'll get back to you within 24 hours.
            </p>
            <div style={{
              height: "1px",
              background: "linear-gradient(to right, rgba(200,240,74,0.2), rgba(200,240,74,0.04) 60%, transparent)",
            }} />
          </div>

          <div className="quote-drawer-body" style={{ flex: "0 0 auto" }}>
            {submitted ? (
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                textAlign: "center", paddingTop: "40px", gap: "20px",
              }}>
                <div style={{
                  width: "72px", height: "72px", borderRadius: "50%",
                  background: "rgba(200,240,74,0.12)",
                  border: "1px solid rgba(200,240,74,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 32px rgba(200,240,74,0.12)",
                }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="#c8f04a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p style={{ color: "#f8f8f4", fontSize: "1.1rem", fontWeight: 400, fontFamily: "Inter, Arial, sans-serif", margin: "0 0 8px", letterSpacing: "-0.01em" }}>Message sent!</p>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.82rem", fontFamily: "Inter, Arial, sans-serif", fontWeight: 300, lineHeight: 1.65, margin: 0 }}>We'll be in touch within 24 hours.</p>
                </div>
                <button onClick={onClose} style={{
                  marginTop: "8px", padding: "13px 36px",
                  background: "#c8f04a", border: "none", borderRadius: "8px",
                  color: "#0a3a1a", fontSize: "0.68rem", fontWeight: 700,
                  fontFamily: "Inter, Arial, sans-serif", letterSpacing: "0.12em",
                  textTransform: "uppercase", cursor: "pointer",
                  transition: "background 0.2s, transform 0.15s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#d8ff5a"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#c8f04a"; e.currentTarget.style.transform = "translateY(0)"; }}
                >Close</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Full name <span style={{ color: "#c8f04a" }}>*</span></label>
                  <input type="text" placeholder="Jane Smith" value={form.fullName}
                    onChange={handleChange("fullName")}
                    onFocus={() => setFocused("fullName")} onBlur={() => setFocused(null)}
                    style={fieldStyle("fullName")} />
                  {errors.fullName && <span style={errorStyle}>{errors.fullName}</span>}
                </div>

                <div>
                  <label style={labelStyle}>Email <span style={{ color: "#c8f04a" }}>*</span></label>
                  <input type="email" placeholder="jane@company.com" value={form.email}
                    onChange={handleChange("email")}
                    onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                    style={fieldStyle("email")} />
                  {errors.email && <span style={errorStyle}>{errors.email}</span>}
                </div>

                <div>
                  <label style={labelStyle}>Phone</label>
                  <QuotePhoneInput
                    value={form.phone}
                    onChange={(phone) => {
                      setForm((current) => ({ ...current, phone }));
                      if (errors.phone) {
                        setErrors((er) => {
                          const next = { ...er };
                          delete next.phone;
                          return next;
                        });
                      }
                    }}
                    onFocus={() => setFocused("phone")}
                    onBlur={() => setFocused(null)}
                  />
                  {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
                </div>

                <div>
                  <label style={labelStyle}>Company <span style={{ color: "#c8f04a" }}>*</span></label>
                  <input type="text" placeholder="Acme Ltd." value={form.company}
                    onChange={handleChange("company")}
                    onFocus={() => setFocused("company")} onBlur={() => setFocused(null)}
                    style={fieldStyle("company")} />
                  {errors.company && <span style={errorStyle}>{errors.company}</span>}
                </div>

                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="quote-website">Website</label>
                  <input
                    id="quote-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange("website")}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Tell us about your project <span style={{ color: "#c8f04a" }}>*</span></label>
                  <textarea
                    placeholder="Describe your goals, timeline, budget, or anything else you'd like us to know..."
                    value={form.project}
                    onChange={handleChange("project")}
                    onFocus={() => setFocused("project")} onBlur={() => setFocused(null)}
                    style={fieldStyle("project", true)} />
                  {errors.project && <span style={errorStyle}>{errors.project}</span>}
                </div>

                {submitError ? (
                  <p style={{
                    margin: 0, color: "rgba(255,100,80,0.95)", fontSize: "0.72rem",
                    fontFamily: "Inter, Arial, sans-serif", fontWeight: 400, lineHeight: 1.5,
                    textAlign: "center",
                  }}>
                    {submitError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={sending}
                  style={{
                  marginTop: "6px", width: "100%", padding: "16px 24px",
                  background: sending ? "rgba(200,240,74,0.55)" : "#c8f04a", border: "none", borderRadius: "10px",
                  color: "#0a2a12", fontSize: "0.7rem", fontWeight: 700,
                  fontFamily: "Inter, Arial, sans-serif", letterSpacing: "0.14em",
                  textTransform: "uppercase", cursor: sending ? "wait" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                  transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
                  boxShadow: "0 4px 20px rgba(200,240,74,0.2)",
                  opacity: sending ? 0.85 : 1,
                }}
                  onMouseEnter={(e) => {
                    if (sending) return;
                    e.currentTarget.style.background = "#d8ff5a";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 28px rgba(200,240,74,0.32)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = sending ? "rgba(200,240,74,0.55)" : "#c8f04a";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 20px rgba(200,240,74,0.2)";
                  }}
                  onMouseDown={(e)  => { if (!sending) e.currentTarget.style.transform = "translateY(1px)"; }}
                  onMouseUp={(e)    => { if (!sending) e.currentTarget.style.transform = "translateY(-2px)"; }}
                >
                  {sending ? "Sending..." : "Send message"}
                  {!sending ? (
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                      <path d="M3 9h12M11 5l4 4-4 4" stroke="#0a2a12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : null}
                </button>

                <p style={{
                  color: "rgba(255,255,255,0.2)", fontSize: "0.62rem",
                  fontFamily: "Inter, Arial, sans-serif", fontWeight: 300,
                  lineHeight: 1.7, textAlign: "center", margin: 0,
                }}>
                  By submitting you agree to our{" "}
                  <Link href="/privacy-policy" style={{ color: "rgba(200,240,74,0.45)", textDecoration: "underline", textUnderlineOffset: "2px" }}>
                    Privacy Policy
                  </Link>
                  . We'll never share your data.
                </p>
              </form>
            )}
          </div>

          <div className="quote-drawer-footer" style={{
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            marginTop: "auto",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", justifyContent: "space-between" }}>
              <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.57rem", fontFamily: "Inter, Arial, sans-serif", fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.55 }}>
                CR No. {QUOTE_COMPANY.cr}
              </span>
              <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.57rem", fontFamily: "Inter, Arial, sans-serif", fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.55 }}>
                VAT No. {QUOTE_COMPANY.vat}
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", justifyContent: "space-between" }}>
              <a
                href={QUOTE_COMPANY.phoneHref}
                style={{ color: "rgba(200,240,74,0.45)", fontSize: "0.57rem", fontFamily: "Inter, Arial, sans-serif", fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.55, textDecoration: "none" }}
              >
                {QUOTE_COMPANY.phone}
              </a>
              <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.57rem", fontFamily: "Inter, Arial, sans-serif", fontWeight: 400, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 1.55 }}>
                {QUOTE_COMPANY.address}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (!portalTarget) return null;
  return createPortal(drawerUi, portalTarget);
}

// ── Service item ──────────────────────────────────────────────
function ServiceItem({ service, bottomBorder }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link href={service.href} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", flexDirection: "column", gap: "14px",
        padding: "36px 24px 36px 20px",
        borderBottom: bottomBorder ? "1px solid rgba(255,255,255,0.08)" : "none",
        backgroundColor: hovered ? "#ffffff" : "transparent",
        borderRadius: "14px",
        textDecoration: "none", cursor: "pointer",
        transition: "background-color 0.22s ease, border-color 0.22s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}>
        <span style={{
          color: hovered ? "#0a0a09" : "rgba(255,255,255,0.7)",
          flexShrink: 0, marginTop: "2px", display: "block",
          transform: hovered ? "translateY(-3px)" : "translateY(0)",
          transition: "transform 0.25s ease, color 0.25s ease",
        }}>{service.icon}</span>
        <span style={{
          color: hovered ? "#0a0a09" : "rgba(255,255,255,0.88)",
          fontSize: "0.86rem", lineHeight: 1.6, transition: "color 0.2s",
          ...NAV_MONO_LABEL,
        }}>{service.title}</span>
      </div>
      <p style={{
        color: hovered ? "rgba(10,10,9,0.68)" : "rgba(255,255,255,0.35)",
        fontSize: "0.86rem", lineHeight: 1.6, margin: 0, paddingLeft: "62px",
        transition: "color 0.2s",
        fontFamily: "Inter, Arial, sans-serif",
        fontWeight: 400, fontStyle: "normal",
        letterSpacing: "0.06em",
        textRendering: "geometricPrecision",
        WebkitFontSmoothing: "antialiased", MozOsxFontSmoothing: "grayscale",
      }}>{service.desc}</p>
    </Link>
  );
}

function ToolMegaItem({ tool }) {
  return (
    <Link
      href={tool.href}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        padding: "clamp(18px, 2vw, 24px) clamp(14px, 1.6vw, 20px)",
        borderRadius: "14px",
        textDecoration: "none",
        transition: "background 0.22s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#f8f8f4",
          fontSize: "clamp(1rem, 1.2vw, 1.12rem)",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        {tool.title}
      </p>
      <p
        style={{
          margin: 0,
          color: "rgba(255,255,255,0.55)",
          fontSize: "0.88rem",
          lineHeight: 1.55,
          fontFamily: "Inter, Arial, sans-serif",
          fontWeight: 400,
        }}
      >
        {tool.desc}
      </p>
    </Link>
  );
}

function MegaSideCard({ title, subtitle, href, onQuoteClick, quoteMode }) {
  if (quoteMode) {
    return (
      <div style={{ display: "flex", alignItems: "center", padding: "36px 0 36px clamp(24px, 2.5vw, 44px)" }}>
        <div
          style={{
            background: "#f4f1ea",
            borderRadius: "20px",
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            minHeight: "200px",
            border: "1px solid rgba(22,45,36,0.08)",
          }}
        >
          <p
            style={{
              color: "#162D24",
              fontSize: "0.92rem",
              fontWeight: 500,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.5,
              fontFamily: "Inter, Arial, sans-serif",
              margin: 0,
            }}
          >
            Get a quote
          </p>
          <button
            type="button"
            aria-label="Get a quote"
            onClick={() => onQuoteClick?.()}
            style={{
              marginTop: "36px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "#162D24",
              border: "none",
              cursor: "pointer",
              transition: "transform 0.22s, background 0.22s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.12)";
              e.currentTarget.style.background = "#1f4638";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = "#162D24";
            }}
          >
            <svg width="24" height="24" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M3 9h12M11 5l4 4-4 4"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", padding: "28px 0 28px clamp(20px, 2.2vw, 36px)" }}>
      <Link
        href={href}
        style={{
          background: "linear-gradient(145deg, #1F4638 0%, #162D24 100%)",
          borderRadius: "20px",
          padding: "clamp(28px, 3vw, 36px) clamp(24px, 2.5vw, 32px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          minHeight: "200px",
          border: "1px solid rgba(200,240,74,0.22)",
          textDecoration: "none",
          transition: "border-color 0.22s, transform 0.22s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(200,240,74,0.45)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(200,240,74,0.22)";
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <div>
          <p
            style={{
              color: "#c8f04a",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              margin: "0 0 12px",
              fontFamily: "Inter, Arial, sans-serif",
            }}
          >
            {subtitle}
          </p>
          <p
            style={{
              color: "#f8f8f4",
              fontSize: "clamp(1.05rem, 1.2vw, 1.2rem)",
              fontWeight: 600,
              lineHeight: 1.4,
              margin: 0,
              fontFamily: "Inter, Arial, sans-serif",
            }}
          >
            {title}
          </p>
        </div>
        <span
          style={{
            marginTop: "32px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "52px",
            height: "52px",
            borderRadius: "50%",
            background: "#c8f04a",
            alignSelf: "flex-start",
          }}
          aria-hidden
        >
          <svg width="22" height="22" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 9h12M11 5l4 4-4 4"
              stroke="#162D24"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </Link>
    </div>
  );
}

// ── Mega dropdown ─────────────────────────────────────────────
function MegaDropdown({ visible, variant, onMouseEnter, onMouseLeave, onQuoteClick }) {
  const panelRef = useRef(null);
  useEffect(() => {
    if (!panelRef.current) return;
    if (visible) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: -16, pointerEvents: "none" },
        { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.38, ease: "power3.out" },
      );
    } else {
      gsap.to(panelRef.current, {
        opacity: 0,
        y: -10,
        pointerEvents: "none",
        duration: 0.24,
        ease: "power2.in",
      });
    }
  }, [visible]);

  const tools = getToolsForMegaMenu();
  const isTools = variant === "tools";

  return (
    <div
      ref={panelRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: "fixed",
        top: `${HEADER_BAR_HEIGHT}px`,
        left: 0,
        right: 0,
        zIndex: 140,
        background: "#0a0a09",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        opacity: 0,
        pointerEvents: "none",
        padding: "clamp(18px, 2.2vw, 28px) clamp(32px, 5vw, 80px)",
      }}
    >
      {isTools ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: "0 clamp(24px, 3vw, 48px)",
            maxWidth: "960px",
            margin: "0 auto",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "clamp(12px, 2vw, 20px)",
              borderRight: "1px solid rgba(255,255,255,0.07)",
              paddingRight: "clamp(20px, 2.5vw, 40px)",
            }}
          >
            {tools.map((t) => (
              <ToolMegaItem key={t.href} tool={t} />
            ))}
          </div>
          <MegaSideCard
            title="View all tools"
            subtitle="Built by Saqrih"
            href="/tools"
          />
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 320px",
            gap: "0 clamp(24px, 3vw, 56px)",
            maxWidth: "1400px",
            margin: "0 auto",
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              gridColumn: "1 / 4",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "0 clamp(24px, 3vw, 56px)",
              borderRight: "1px solid rgba(255,255,255,0.07)",
              paddingRight: "clamp(24px, 3vw, 56px)",
            }}
          >
            {SERVICES.map((s, i) => (
              <ServiceItem key={i} service={s} bottomBorder={i < 6} />
            ))}
          </div>
          <MegaSideCard quoteMode onQuoteClick={onQuoteClick} />
        </div>
      )}
    </div>
  );
}

// ── Animated nav link ─────────────────────────────────────────
function AnimatedNavLink({ label, href, dimmed = false, onHoverStart, onHoverEnd, hasMega, megaOpen, linkColor }) {
  const wrapRef = useRef(null), textRef = useRef(null), cloneRef = useRef(null), tlRef = useRef(null);
  const heightRef = useMeasuredHeight(wrapRef);
  useEffect(() => {
    const wrap = wrapRef.current, text = textRef.current, clone = cloneRef.current;
    if (!wrap || !text || !clone) return;
    const getH = () => heightRef.current || wrap.offsetHeight;
    const H = getH();
    gsap.set(clone, { y: H, opacity: 1 });
    gsap.set(text,  { y: 0, opacity: 1 });
    const onEnter = () => {
      const h = getH();
      tlRef.current?.kill();
      tlRef.current = gsap.timeline({ defaults: { duration: 0.52, ease: "power3.inOut" } });
      tlRef.current.to(text, { y: -h }, 0).to(clone, { y: 0 }, 0)
        .to(clone, { scale: 1.08, duration: 0.14, ease: "power1.out" }, 0.50)
        .to(clone, { scale: 1.0,  duration: 0.13, ease: "power1.inOut" }, 0.64);
    };
    const onLeave = () => {
      const h = getH();
      tlRef.current?.kill();
      tlRef.current = gsap.timeline({ defaults: { duration: 0.48, ease: "power3.inOut" } });
      tlRef.current.to(clone, { y: h }, 0).to(text, { y: 0 }, 0);
    };
    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    return () => { wrap.removeEventListener("mouseenter", onEnter); wrap.removeEventListener("mouseleave", onLeave); tlRef.current?.kill(); };
  }, [heightRef]);

  const navClass = `header-nav-link${dimmed ? " header-nav-link--dimmed" : ""}`;

  const linkContent = (
    <>
      <span ref={textRef} style={{ display: "block", lineHeight: 1.6, whiteSpace: "nowrap" }}>
        <span style={NAV_MONO_LABEL}>
          {label}
        </span>
        {hasMega && (
          <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ display: "inline-block", marginLeft: "5px", verticalAlign: "middle", transition: "transform 0.25s", transform: megaOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
            <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      <span ref={cloneRef} aria-hidden="true" style={{ display: "block", lineHeight: 1.6, whiteSpace: "nowrap", color: linkColor || "#ffffff", position: "absolute" }}>
        <span style={NAV_MONO_LABEL}>
          {label}
        </span>
        {hasMega && (
          <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ display: "inline-block", marginLeft: "5px", verticalAlign: "middle" }}>
            <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
    </>
  );

  if (hasMega) {
    return (
      <button
        type="button"
        ref={wrapRef}
        className="header-nav-trigger"
        aria-expanded={megaOpen}
        aria-haspopup="true"
        aria-label={`${label} menu`}
        onMouseEnter={() => onHoverStart?.(label)}
        onMouseLeave={() => { if (!hasMega) onHoverEnd?.(); }}
      >
        {linkContent}
      </button>
    );
  }

  return (
    <Link
      href={href || "/"}
      ref={wrapRef}
      className={navClass}
      onMouseEnter={() => onHoverStart?.(label)}
      onMouseLeave={() => onHoverEnd?.()}
    >
      {linkContent}
    </Link>
  );
}

// ── Animated CTA button ───────────────────────────────────────
function AnimatedCTAButton({ label, onClick, ctaBg, ctaColor, ctaBorder }) {
  const wrapRef = useRef(null), textRef = useRef(null), cloneRef = useRef(null), tlRef = useRef(null);
  const heightRef = useMeasuredHeight(wrapRef);

  // Keep a ref to always have latest theme values in the event handlers
  const themeRef = useRef({ ctaBg, ctaColor, ctaBorder });
  useEffect(() => { themeRef.current = { ctaBg, ctaColor, ctaBorder }; }, [ctaBg, ctaColor, ctaBorder]);

  useEffect(() => {
    const wrap = wrapRef.current, text = textRef.current, clone = cloneRef.current;
    if (!wrap || !text || !clone) return;
    const getH = () => heightRef.current || wrap.offsetHeight;
    const H = getH();
    gsap.set(clone, { y: H, opacity: 1 });
    gsap.set(text,  { y: 0, opacity: 1 });
    const onEnter = () => {
      const h = getH();
      const { ctaBg: bg } = themeRef.current;
      // Invert: hover bg is the text color of current theme
      const hoverBg = bg === "#ffffff" ? "#0a0a09" : "#ffffff";
      tlRef.current?.kill();
      gsap.to(wrap, { backgroundColor: hoverBg, borderColor: hoverBg, duration: 0.35, ease: "power2.out" });
      tlRef.current = gsap.timeline({ defaults: { duration: 0.52, ease: "power3.inOut" } });
      tlRef.current.to(text, { y: -h }, 0).to(clone, { y: 0 }, 0)
        .to(clone, { scale: 1.08, duration: 0.14, ease: "power1.out" }, 0.50)
        .to(clone, { scale: 1.0,  duration: 0.13, ease: "power1.inOut" }, 0.64);
    };
    const onLeave = () => {
      const h = getH();
      const { ctaBg: bg, ctaBorder: border } = themeRef.current;
      tlRef.current?.kill();
      gsap.to(wrap, { backgroundColor: bg, borderColor: border, duration: 0.35, ease: "power2.out" });
      tlRef.current = gsap.timeline({ defaults: { duration: 0.48, ease: "power3.inOut" } });
      tlRef.current.to(clone, { y: h }, 0).to(text, { y: 0 }, 0);
    };
    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    return () => { wrap.removeEventListener("mouseenter", onEnter); wrap.removeEventListener("mouseleave", onLeave); tlRef.current?.kill(); };
  }, [heightRef]);

  const ctaStyle = {
    "--header-cta-bg": ctaBg || "#ffffff",
    "--header-cta-border": ctaBorder || "#ffffff",
    "--header-cta-color": ctaColor || "#0a0a09",
  };

  const ctaContent = (
    <>
      <span ref={textRef} style={{ display: "block", lineHeight: 1, color: ctaColor || "#0a0a09", whiteSpace: "nowrap", transition: "color 0.5s ease" }}>{label}</span>
      <span ref={cloneRef} aria-hidden="true" style={{ display: "block", lineHeight: 1, color: ctaBg === "#0a0a09" ? "#ffffff" : "#ffffff", whiteSpace: "nowrap", position: "absolute" }}>{label}</span>
    </>
  );

  return (
    <button type="button" ref={wrapRef} className="header-cta-btn" onClick={onClick} style={ctaStyle}>
      {ctaContent}
    </button>
  );
}

// ── Animated mobile menu link ─────────────────────────────────
function AnimatedMobileMenuLink({ label, href, onClose }) {
  const wrapRef = useRef(null), textRef = useRef(null), cloneRef = useRef(null), tlRef = useRef(null);
  const heightRef = useMeasuredHeight(wrapRef);
  useEffect(() => {
    const wrap = wrapRef.current, text = textRef.current, clone = cloneRef.current;
    if (!wrap || !text || !clone) return;
    const getH = () => heightRef.current || wrap.offsetHeight;
    const H = getH();
    gsap.set(clone, { y: H, opacity: 0 });
    gsap.set(text,  { y: 0, opacity: 1 });
    const onEnter = () => {
      const h = getH();
      tlRef.current?.kill();
      tlRef.current = gsap.timeline({ defaults: { duration: 0.65, ease: "power4.inOut" } });
      tlRef.current.to(text, { y: -h, opacity: 0 }, 0).to(clone, { y: 0, opacity: 1 }, 0);
    };
    const onLeave = () => {
      const h = getH();
      tlRef.current?.kill();
      tlRef.current = gsap.timeline({ defaults: { duration: 0.55, ease: "power4.inOut" } });
      tlRef.current.to(clone, { y: h, opacity: 0 }, 0).to(text, { y: 0, opacity: 1 }, 0);
    };
    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    return () => { wrap.removeEventListener("mouseenter", onEnter); wrap.removeEventListener("mouseleave", onLeave); tlRef.current?.kill(); };
  }, [heightRef]);

  return (
    <Link href={href || "/"} ref={wrapRef} onClick={onClose} style={{
      position: "relative", overflow: "hidden", display: "block",
      padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)",
      textDecoration: "none", cursor: "pointer",
    }}>
      <span ref={textRef} style={{
        display: "block", lineHeight: 1.6, whiteSpace: "nowrap",
        color: "rgba(255,255,255,0.82)",
        fontSize: "clamp(1.4rem, 4.05vw, 1.87rem)",
        willChange: "transform",
        ...NAV_MONO_LABEL,
      }}>{label}</span>
      <span ref={cloneRef} aria-hidden="true" style={{
        display: "block", lineHeight: 1.6, whiteSpace: "nowrap",
        color: "#ffffff", position: "absolute", top: "14px", left: 0,
        fontSize: "clamp(1.4rem, 4.05vw, 1.87rem)",
        willChange: "transform",
        ...NAV_MONO_LABEL,
      }}>{label}</span>
    </Link>
  );
}

// ── Mobile menu ───────────────────────────────────────────────
function MobileMenu({ open, onClose, onQuoteClick }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsMenu = getToolsForMegaMenu();

  useEffect(() => {
    if (!open) {
      setServicesOpen(false);
      setToolsOpen(false);
    }
  }, [open]);

  // Stop Lenis so the menu can scroll with touch / wheel.
  useEffect(() => {
    const lenis = typeof window !== "undefined" ? window.__lenis : null;
    if (!lenis) return;
    if (open) lenis.stop?.();
    else lenis.start?.();
    return () => { lenis.start?.(); };
  }, [open]);

  return (
    <div
      data-lenis-prevent
      data-lenis-prevent-touch
      data-lenis-prevent-wheel
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "linear-gradient(165deg, #0c1410 0%, #162D24 48%, #0a1210 100%)",
        display: "flex",
        flexDirection: "column",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transform: open ? "translateY(0)" : "translateY(-12px)",
        transition: "opacity 0.3s ease, transform 0.3s ease",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 70% 45% at 80% -10%, rgba(200,240,74,0.12) 0%, transparent 55%)",
        }}
      />

      <button
        onClick={onClose}
        aria-label="Close menu"
        style={{
          position: "absolute",
          top: "18px",
          right: "18px",
          zIndex: 2,
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.04)",
          color: "rgba(255,255,255,0.7)",
          fontSize: "1.05rem",
          cursor: "pointer",
          lineHeight: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        ✕
      </button>

      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
          overscrollBehavior: "contain",
          touchAction: "pan-y",
          padding: "88px 22px max(40px, env(safe-area-inset-bottom))",
          position: "relative",
          zIndex: 1,
        }}
      >
        <p style={{
          margin: "0 0 28px",
          color: "rgba(200,240,74,0.7)",
          fontSize: "0.65rem",
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontFamily: "Inter, Arial, sans-serif",
        }}>
          Menu
        </p>

        <nav style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {NAV_ITEMS.map((item) => {
            if (item.hasMega) {
              const isServices = item.megaKey === "services";
              const accordionOpen = isServices ? servicesOpen : toolsOpen;
              const toggleAccordion = isServices
                ? () => setServicesOpen((v) => !v)
                : () => setToolsOpen((v) => !v);

              return (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={accordionOpen}
                    onClick={toggleAccordion}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "14px",
                      padding: "16px 0",
                      background: "none",
                      border: "none",
                      borderBottom: accordionOpen
                        ? "1px solid transparent"
                        : "1px solid rgba(255,255,255,0.08)",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span style={{
                      display: "block",
                      lineHeight: 1.25,
                      color: "#f8f8f4",
                      fontSize: "clamp(1.45rem, 5.2vw, 1.9rem)",
                      ...NAV_MONO_LABEL,
                    }}>
                      {item.label}
                    </span>
                    <span
                      style={{
                        flexShrink: 0,
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: accordionOpen ? "#c8f04a" : "rgba(255,255,255,0.06)",
                        border: accordionOpen
                          ? "1px solid rgba(200,240,74,0.9)"
                          : "1px solid rgba(255,255,255,0.12)",
                        transition: "background 0.25s ease, border-color 0.25s ease, transform 0.25s ease",
                        transform: accordionOpen ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden>
                        <path
                          d="M1 1l5 5 5-5"
                          stroke={accordionOpen ? "#0a2a12" : "rgba(255,255,255,0.75)"}
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {accordionOpen ? (
                    <div
                      style={{
                        margin: "4px 0 18px",
                        padding: "10px 12px",
                        borderRadius: "16px",
                        background: "rgba(255,255,255,0.035)",
                        border: "1px solid rgba(200,240,74,0.14)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
                      }}
                    >
                      {(isServices ? SERVICES : toolsMenu).map((entry, index) => {
                        const href = isServices ? entry.href : entry.href;
                        const title = isServices ? entry.title : entry.title;
                        const listLen = isServices ? SERVICES.length : toolsMenu.length;
                        return (
                          <Link
                            key={href}
                            href={href}
                            onClick={onClose}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "14px",
                              padding: "13px 8px",
                              borderBottom:
                                index < listLen - 1
                                  ? "1px solid rgba(255,255,255,0.06)"
                                  : "none",
                              textDecoration: "none",
                            }}
                          >
                            <span
                              style={{
                                flexShrink: 0,
                                width: "28px",
                                color: "rgba(200,240,74,0.75)",
                                fontSize: "0.68rem",
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                fontFamily: "Inter, Arial, sans-serif",
                              }}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span
                              style={{
                                flex: 1,
                                color: "rgba(248,248,244,0.92)",
                                fontSize: "0.98rem",
                                fontWeight: 500,
                                letterSpacing: "-0.015em",
                                lineHeight: 1.3,
                                fontFamily: "Inter, Arial, sans-serif",
                              }}
                            >
                              {title}
                            </span>
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                              <path
                                d="M3 8h9M8 4l4 4-4 4"
                                stroke="rgba(200,240,74,0.55)"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        );
                      })}
                      {!isServices ? (
                        <Link
                          href="/tools"
                          onClick={onClose}
                          style={{
                            display: "block",
                            marginTop: "8px",
                            padding: "12px 8px 4px",
                            color: "#c8f04a",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            fontFamily: "Inter, Arial, sans-serif",
                          }}
                        >
                          View all tools
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <div key={item.label} style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <AnimatedMobileMenuLink
                  label={item.label}
                  href={item.href}
                  onClose={onClose}
                />
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => { onQuoteClick?.(); onClose?.(); }}
          style={{
            marginTop: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            width: "100%",
            padding: "16px 28px",
            border: "none",
            borderRadius: "999px",
            color: "#0a2a12",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textAlign: "center",
            background: "#c8f04a",
            cursor: "pointer",
            fontFamily: "Inter, Arial, sans-serif",
            boxShadow: "0 10px 28px rgba(200,240,74,0.22)",
          }}
        >
          GET A QUOTE
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8h9M8 4l4 4-4 4" stroke="#0a2a12" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Burger icon ───────────────────────────────────────────────
function BurgerIcon({ open, color = "white" }) {
  return (
    <svg viewBox="0 0 14 7" fill="none" width="14" height="7">
      {[0,2,4,6,8,10,12].map((x, i) => (
        <circle key={`t${i}`} cx={x * 0.999 + 0.665} cy="0.665" r="0.665"
          fill={open ? "rgba(255,255,255,0.4)" : color} style={{ transition: "fill 0.5s ease" }} />
      ))}
      {[0,2,4,6,8,10,12].map((x, i) => (
        <circle key={`b${i}`} cx={x * 0.999 + 0.665} cy="5.692" r="0.665"
          fill={color} style={{ transition: "fill 0.5s ease" }} />
      ))}
    </svg>
  );
}

// ── Header ────────────────────────────────────────────────────
export default function Header({ quoteOpen, setQuoteOpen }) {
  const headerRef       = useRef(null);
  const megaRef         = useRef(null);
  const closeTimerRef   = useRef(null);

  const [menuOpen,            setMenuOpen]            = useState(false);
  const [hoveredNav,          setHoveredNav]          = useState(null);
  const [activeMega,          setActiveMega]          = useState(null);
  const [internalQuoteOpen,   setInternalQuoteOpen]   = useState(false);
  const [headerHidden,        setHeaderHidden]        = useState(false);
  const [headerScrolled,      setHeaderScrolled]      = useState(false);

  // ── NEW: tracks which section the header is currently over ──
  const [headerTheme, setHeaderTheme] = useState("dark"); // "dark" | "light" | "media"

  const lastScrollYRef = useRef(0);
  const isQuoteControlled = typeof quoteOpen === "boolean" && typeof setQuoteOpen === "function";
  const resolvedQuoteOpen = isQuoteControlled ? quoteOpen : internalQuoteOpen;

  const openQuoteDrawer  = () => { if (isQuoteControlled) setQuoteOpen(true);  else setInternalQuoteOpen(true);  };
  const closeQuoteDrawer = () => { if (isQuoteControlled) setQuoteOpen(false); else setInternalQuoteOpen(false); };

  useEffect(() => {
    document.body.style.overflow = (menuOpen || resolvedQuoteOpen) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, resolvedQuoteOpen]);

  // ── Hide/show header on scroll ───────────────────────────────
  useEffect(() => {
    if (activeMega || menuOpen || resolvedQuoteOpen) {
      setHeaderHidden(false);
      lastScrollYRef.current = typeof window !== "undefined" ? window.scrollY : 0;
      return;
    }
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const prev = lastScrollYRef.current;
      const delta = y - prev;
      lastScrollYRef.current = y;
      setHeaderScrolled(y > 48);
      if (y < 36) {
        setHeaderHidden(false);
        return;
      }

      // Hide only on intentional downward scroll; reveal quickly on slight reverse scroll.
      if (delta > 18 && y > 150) setHeaderHidden(true);
      else if (delta < -2) setHeaderHidden(false);
    };
    lastScrollYRef.current = window.scrollY || 0;
    setHeaderScrolled(lastScrollYRef.current > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeMega, menuOpen, resolvedQuoteOpen]);

  // ── Section-aware brand theming via data-header + IntersectionObserver ──
  useHeaderThemeObserver(setHeaderTheme, HEADER_BAR_HEIGHT);

  useEffect(() => {
    const onOpenQuoteDrawer = () => openQuoteDrawer();
    window.addEventListener("open-quote-drawer", onOpenQuoteDrawer);
    return () => window.removeEventListener("open-quote-drawer", onOpenQuoteDrawer);
  }, [isQuoteControlled, setQuoteOpen]);

  useEffect(() => {
    const onClick = (e) => {
      const clickedInsideHeader = headerRef.current?.contains(e.target);
      const clickedInsideMega   = megaRef.current?.contains(e.target);
      if (!clickedInsideHeader && !clickedInsideMega) setActiveMega(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const openMega = (key) => {
    clearTimeout(closeTimerRef.current);
    setActiveMega(key);
  };
  const closeMega = () => {
    closeTimerRef.current = setTimeout(() => setActiveMega(null), 140);
  };

  // Derive current theme values — force dark theme when mega is open
  const showHeaderBlur = headerScrolled && !headerHidden && !activeMega;
  const logoTheme = activeMega || showHeaderBlur
    ? HEADER_THEMES.dark
    : (HEADER_THEMES[headerTheme] || HEADER_THEMES.dark);

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 150,
          transform: headerHidden ? "translateY(calc(-100% - 40px))" : "translateY(0)",
          transition: "transform 0.95s cubic-bezier(0.33, 1, 0.28, 1)",
          willChange: "transform",
          pointerEvents: headerHidden ? "none" : "auto",
        }}
      >
        <header ref={headerRef} className={showHeaderBlur ? "site-header site-header--blurred" : "site-header"} style={{
          position: "relative",
          width: "100%",
          minHeight: `${HEADER_BAR_HEIGHT}px`,
          height: `${HEADER_BAR_HEIGHT}px`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 clamp(16px, 2.8vw, 32px)",
          background: showHeaderBlur ? "rgba(10, 10, 9, 0.72)" : "transparent",
          backdropFilter: showHeaderBlur ? "blur(20px) saturate(1.2)" : "none",
          WebkitBackdropFilter: showHeaderBlur ? "blur(20px) saturate(1.2)" : "none",
          borderBottom: showHeaderBlur ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
          boxShadow: showHeaderBlur ? "0 8px 32px rgba(0, 0, 0, 0.28)" : "none",
          transition:
            "background 0.45s ease, backdrop-filter 0.45s ease, border-color 0.45s ease, box-shadow 0.45s ease",
        }}>

          {/* ── Logo + Wordmark — colors shift with theme ── */}
          <Link href="/" aria-label="Saqrih — Back home"
            style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <BrandLogo
              height="48px"
              logoFilter={logoTheme.logoFilter}
              logoOpacity={logoTheme.logoOpacity}
              logoBlendMode={logoTheme.logoBlendMode}
            />
            <BrandWordmark
              color={logoTheme.wordmarkColor}
              gradient={logoTheme.wordmarkGradient}
              opacity={logoTheme.wordmarkOpacity}
              blendMode={logoTheme.wordmarkBlendMode || "normal"}
            />
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "clamp(10px, 1.5vw, 16px)" }}>
            <nav aria-label="Primary navigation" className="header-desktop-nav" style={{
              display: "flex", alignItems: "center",
              gap: "clamp(6px, 1.4vw, 22px)",
              background: "rgba(0,0,0,0.72)",
              backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px", padding: "8px 12px",
              "--header-nav-color": HEADER_CONTROLS.navLinkColor || "rgba(255,255,255,0.82)",
              "--header-nav-color-dimmed": HEADER_CONTROLS.navLinkColor
                ? HEADER_CONTROLS.navLinkColor.replace("0.82", "0.35")
                : "rgba(255,255,255,0.35)",
              "--header-cta-bg": HEADER_CONTROLS.ctaBg,
              "--header-cta-border": HEADER_CONTROLS.ctaBorder,
              "--header-cta-color": HEADER_CONTROLS.ctaColor,
            }}>
              {NAV_ITEMS.map((item) => (
                <div key={item.label}
                  onMouseEnter={() => {
                    if (item.hasMega) openMega(item.megaKey);
                    setHoveredNav(item.label);
                  }}
                  onMouseLeave={() => {
                    if (item.hasMega) closeMega();
                    setHoveredNav(null);
                  }}
                  style={{ position: "relative" }}
                >
                  <AnimatedNavLink
                    label={item.label}
                    href={item.href}
                    hasMega={item.hasMega}
                    megaOpen={item.hasMega && activeMega === item.megaKey}
                    dimmed={hoveredNav !== null && hoveredNav !== item.label}
                    onHoverStart={setHoveredNav}
                    onHoverEnd={() => setHoveredNav(null)}
                    linkColor={HEADER_CONTROLS.navLinkColor}
                  />
                </div>
              ))}
              <AnimatedCTAButton
                label="GET A QUOTE"
                onClick={() => openQuoteDrawer()}
                ctaBg={HEADER_CONTROLS.ctaBg}
                ctaColor={HEADER_CONTROLS.ctaColor}
                ctaBorder={HEADER_CONTROLS.ctaBorder}
              />
            </nav>

            {/* ── Burger — color shifts with theme ── */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-pressed={menuOpen}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="header-burger"
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "none", border: "none", cursor: "pointer", padding: "4px",
              }}
            >
              <span style={{
                fontSize: "0.6rem", fontWeight: 700,
                letterSpacing: "0.14em",
                color: HEADER_CONTROLS.burgerColor,
                transition: "color 0.5s ease",
              }}>
                {menuOpen ? "CLOSE" : "MENU"}
              </span>
              <BurgerIcon open={menuOpen} color={HEADER_CONTROLS.burgerColor} />
            </button>
          </div>
        </header>

        <div ref={megaRef}>
          <MegaDropdown
            visible={Boolean(activeMega)}
            variant={activeMega}
            onMouseEnter={() => activeMega && openMega(activeMega)}
            onMouseLeave={closeMega}
            onQuoteClick={() => {
              setActiveMega(null);
              openQuoteDrawer();
            }}
          />
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onQuoteClick={openQuoteDrawer} />
      <QuoteDrawer open={resolvedQuoteOpen} onClose={closeQuoteDrawer} />

      <style>{`
        @media (max-width: 768px) { .header-desktop-nav { display: none !important; } }
        @media (min-width: 769px) { .header-burger      { display: none !important; } }

        .header-nav-link,
        .header-nav-trigger {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 5px 6px;
          font-size: 10px;
          line-height: 1.6;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: color 0.5s ease;
          will-change: transform;
          font-family: Inter, Arial, sans-serif;
          font-weight: 200;
          font-style: normal;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-rendering: geometricPrecision;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          color: var(--header-nav-color, rgba(255, 255, 255, 0.82));
          border: none;
          background: none;
        }

        .header-nav-link--dimmed {
          color: var(--header-nav-color-dimmed, rgba(255, 255, 255, 0.35));
        }

        .header-cta-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 6px 12px;
          background: var(--header-cta-bg, #ffffff);
          border: 1px solid var(--header-cta-border, #ffffff);
          border-radius: 7px;
          color: var(--header-cta-color, #0a0a09);
          font-size: 0.72rem;
          font-weight: 700;
          font-family: Inter, Arial, sans-serif;
          letter-spacing: 0.13em;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: background 0.5s ease, border-color 0.5s ease, color 0.5s ease;
        }

        .site-header--blurred .header-desktop-nav {
          background: rgba(0, 0, 0, 0.42) !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
          backdrop-filter: blur(16px) saturate(1.15) !important;
          -webkit-backdrop-filter: blur(16px) saturate(1.15) !important;
        }

        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #162D24 inset !important;
          -webkit-text-fill-color: #f8f8f4 !important;
          caret-color: #c8f04a;
        }
      `}</style>
    </>
  );
}