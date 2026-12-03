"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { PRE_FOOTER_SURFACE } from "../../lib/preFooterSurface";
import { FOOTER_SERVICE_LINKS } from "../../lib/services/footerServiceLinks";
import { debounceScrollTriggerRefresh } from "../../lib/deferScrollTriggerRefresh";

gsap.registerPlugin(ScrollTrigger);

// ── SVG: Saqrih stacked-waves logo ────────────────────────────
const WavesLogo = () => (
  <svg width="88" height="72" viewBox="0 0 88 72" fill="none" aria-label="Saqrih waves mark">
    <path d="M4  14 Q22  2 44 14 Q66  2 84 14" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.55"/>
    <path d="M4  26 Q22 14 44 26 Q66 14 84 26" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.68"/>
    <path d="M4  38 Q22 26 44 38 Q66 26 84 38" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.82"/>
    <path d="M4  50 Q22 38 44 50 Q66 38 84 50" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.92"/>
    <path d="M4  62 Q22 50 44 62 Q66 50 84 62" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
  </svg>
);

// Section titles — lime accent + title case (reference layout)
const FOOTER_HEADING_COLOR = "#d4ff6a";
const FOOTER_LINK_COLOR = "rgba(255,255,255,0.92)";

// ── Nav data ──────────────────────────────────────────────────
const NAV_WORK_LINKS = [
  { label: "Markets we serve", href: "/markets" },
  { label: "Industries we serve", href: "/industries" },
];

const NAV_ABOUT_LINKS = [
  { label: "Why Saqrih", href: "/why-saqrih" },
  { label: "Tools", href: "/tools" },
  { label: "Contact us", href: "/contact" },
  { label: "Read the blog", href: "/blog" },
  { label: "AI disclosure (llms.txt)", href: "/llms.txt" },
];

const NAV_MAIN = [
  {
    label: "Our services",
    href: "/services/website-design",
    sub: FOOTER_SERVICE_LINKS,
  },
  {
    label: "Our work",
    href: "/work",
    sub: NAV_WORK_LINKS,
  },
  {
    label: "About us",
    href: "/about-us",
    sub: NAV_ABOUT_LINKS,
  },
];

/** Fill column 1 top→bottom, then column 2… (matches reference mega-menu columns). */
function splitSubsIntoSequentialColumns(subs, columnCount) {
  if (columnCount <= 1) return [subs];
  const n = subs.length;
  const base = Math.floor(n / columnCount);
  const rem = n % columnCount;
  const cols = [];
  let idx = 0;
  for (let c = 0; c < columnCount; c++) {
    const take = base + (c < rem ? 1 : 0);
    cols.push(subs.slice(idx, idx + take));
    idx += take;
  }
  return cols;
}

const SUB_LINK_STYLE = {
  color: FOOTER_LINK_COLOR,
  fontSize: "clamp(0.7rem, 0.82vw, 0.8rem)",
  fontWeight: 400,
  letterSpacing: "0.02em",
  lineHeight: 1.35,
  textDecoration: "none",
  transition: "color 0.2s",
};

function FooterSubLink({ item }) {
  return (
    <a
      href={item.href}
      className="footer-hover-line min-w-0 max-w-full whitespace-normal break-words [overflow-wrap:anywhere]"
      style={SUB_LINK_STYLE}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
      onMouseLeave={(e) => (e.currentTarget.style.color = FOOTER_LINK_COLOR)}
    >
      {item.label}
    </a>
  );
}

function FooterServicesLinks({ subs }) {
  const wrapRef = useRef(null);
  const [columnCount, setColumnCount] = useState(3);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const applyWidth = (w) => {
      if (w < 320) setColumnCount(1);
      else if (w < 480) setColumnCount(2);
      else setColumnCount(3);
    };
    applyWidth(el.getBoundingClientRect().width);
    const ro = new ResizeObserver(([entry]) => {
      applyWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const columns = useMemo(
    () => splitSubsIntoSequentialColumns(subs, columnCount),
    [subs, columnCount]
  );

  return (
    <div
      ref={wrapRef}
      className="flex w-full min-w-0 items-start gap-x-[clamp(14px,2vw,28px)]"
    >
      {columns.map((chunk, i) => (
        <div key={i} className="flex min-w-0 flex-1 flex-col gap-[0.35rem]">
          {chunk.map((item) => (
            <FooterSubLink key={item.label} item={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Wave lines background ──────────────────────────────────────
function WaveLines() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, raf = null, tick = 0;

    const LINE_SPACING = 22;
    const AMPLITUDE    = 6;
    const WAVELENGTH   = 220;
    const SPEED        = 0.6;
    const BASE_OPACITY = 0.055;
    const LINE_WIDTH   = 0.85;
    const TILT         = 0.18;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = canvas.width  = Math.round(rect.width)  || canvas.offsetWidth;
      H = canvas.height = Math.round(rect.height) || canvas.offsetHeight;
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      tick += SPEED;

      const rowCount = Math.ceil(H / LINE_SPACING) + 2;
      ctx.lineWidth = LINE_WIDTH;

      for (let r = -1; r < rowCount; r++) {
        const baseY = r * LINE_SPACING;
        const opacityMod = 0.7 + 0.3 * ((r % 5) / 5);
        ctx.strokeStyle = `rgba(255,255,255,${(BASE_OPACITY * opacityMod).toFixed(4)})`;
        ctx.beginPath();

        for (let x = 0; x <= W; x += 2) {
          const tiltY = x * TILT;
          const phase = (r * 0.55) + (tick / WAVELENGTH) * (Math.PI * 2);
          const waveY = Math.sin((x / WAVELENGTH) * Math.PI * 2 - phase) * AMPLITUDE;
          const y = baseY + tiltY + waveY;
          if (x === 0) ctx.moveTo(x, y);
          else         ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    draw();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

const FOOTER_PANEL_BG = "#162D24";

// ── Footer ─────────────────────────────────────────────────────
export default function FooterSection({ animated = true } = {}) {
  const footerRef = useRef(null);
  const veilRef   = useRef(null);

  useEffect(() => {
    if (!animated) return;

    const footer = footerRef.current;
    const veil = veilRef.current;
    if (!footer || !veil) return;

    const timers = [];
    let forceUnlocked = false;
    let footerTrigger = null;

    const getScrollY = () => {
      const lenis = window.__lenis;
      if (lenis && typeof lenis.scroll === "number") return lenis.scroll;
      return window.scrollY;
    };

    const setVeil = (yPercent, animate = false) => {
      if (animate) {
        gsap.to(veil, {
          yPercent,
          duration: 0.55,
          ease: "power2.out",
          overwrite: true,
          force3D: true,
        });
      } else {
        gsap.set(veil, { yPercent, force3D: true });
      }
    };

    // Tall pages (many Unlocking cards) + Lenis can leave scrub progress stuck.
    // Force-reveal once the footer is meaningfully on screen.
    const forceRevealIfNeeded = () => {
      if (forceUnlocked || !footerTrigger) return;

      const scrollY = getScrollY();
      const nearBottom =
        scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 96;

      // Only unstick the veil when Lenis/scrub stalls at the page bottom.
      if (nearBottom && footerTrigger.progress < 0.95) {
        forceUnlocked = true;
        setVeil(-100, false);
      }
    };

    const syncVeilToProgress = (progress) => {
      if (progress >= 0.985) {
        forceUnlocked = true;
        setVeil(-100);
        return;
      }
      if (forceUnlocked) {
        setVeil(-100);
        return;
      }
      setVeil(-100 * progress);
    };

    const ctx = gsap.context(() => {
      gsap.set(veil, { yPercent: 0 });

      footerTrigger = ScrollTrigger.create({
        trigger: footer,
        start: "top bottom",
        end: "top 22%",
        scrub: 1.15,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (self.progress <= 0.02 && self.direction < 0) {
            forceUnlocked = false;
          }
          syncVeilToProgress(self.progress);
        },
        onLeave: () => {
          forceUnlocked = true;
          setVeil(-100);
        },
      });

      syncVeilToProgress(footerTrigger.progress);
    }, footerRef);

    const debouncedRefresh = debounceScrollTriggerRefresh(180);

    const sync = () => {
      debouncedRefresh();
      ScrollTrigger.update();
      if (footerTrigger) {
        syncVeilToProgress(footerTrigger.progress);
      }
      forceRevealIfNeeded();
    };

    requestAnimationFrame(sync);
    timers.push(window.setTimeout(sync, 120));
    timers.push(window.setTimeout(sync, 450));

    const ro = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => {
          debouncedRefresh();
        })
      : null;
    ro?.observe(footer);

    const onScroll = () => forceRevealIfNeeded();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    window.__lenis?.on?.("scroll", onScroll);

    const onRefresh = () => {
      if (!footerTrigger) return;
      syncVeilToProgress(footerTrigger.progress);
      forceRevealIfNeeded();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      ro?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
      window.__lenis?.off?.("scroll", onScroll);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      footerTrigger = null;
      ctx.revert();
    };
  }, [animated]);

  return (
    <footer
      ref={footerRef}
      data-header="dark"
      className="icomat-footer-reveal"
      style={{
        position: "relative",
        width: "100%",
        marginTop: animated ? "-3px" : 0,
        background: animated ? PRE_FOOTER_SURFACE : FOOTER_PANEL_BG,
        overflow: "hidden",
      }}
    >
      {/* Dark panel — outer shell stays light so veil motion never exposes a gray/green seam */}
      <div
        className="icomat-footer-panel"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          minHeight: "720px",
          background: FOOTER_PANEL_BG,
          padding: "clamp(16px, 2.5vw, 28px) clamp(16px, 5vw, 72px) 36px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >

      {/* All footer chrome + copy: fixed in layout; revealed by veil sliding up (inverse of RTS panel sliding over). */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
          minHeight: 0,
        }}
      >

      <WaveLines />

      {/* Radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-10%", right: "-5%",
          width: "55%",   height: "80%",
          background: "radial-gradient(ellipse at 80% 70%, rgba(80,80,70,0.18) 0%, transparent 68%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── TOP ROW ───────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 1, marginTop: 0, paddingTop: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "22px",
          }}
        >
          <div style={{ marginTop: 0, paddingTop: 0 }}>
            <img
              src="/logo/Saqrih_real_logo.png"
              alt="Saqrih"
              style={{
                height: "clamp(56px, 5vw, 76px)",
                width: "auto",
                objectFit: "contain",
              }}
            />
          </div>
          <div style={{ marginTop: 0, paddingTop: 0, textAlign: "right" }}>
            <span style={{
              display: "block",
              fontFamily: "'Arial Black', 'Arial', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.1rem, 11vw, 9rem)",
              letterSpacing: "-0.02em",
              color: "rgba(210,215,220,0.9)",
              lineHeight: 1,
              userSelect: "none",
            }}>
              SAQRIH
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: "20px", width: "100%", marginTop: "48px" }}>
            <nav aria-label="Footer navigation" className="w-full min-w-0">
              <div
                className="footer-nav-row grid w-full min-w-0 items-start text-left grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1fr)]"
                style={{
                  width: "100%",
                  columnGap: "clamp(16px, 2.5vw, 40px)",
                }}
              >
                {NAV_MAIN.map((item) => (
                  <div
                    key={item.label}
                    className={`flex min-w-0 max-w-full flex-col items-stretch ${
                      item.label === "Our services" ? "sm:col-span-2 lg:col-span-1" : ""
                    }`}
                    style={{ gap: "10px" }}
                  >
                    <a
                      href={item.href}
                      className="footer-hover-line whitespace-normal break-words max-w-full"
                      style={{
                        color: FOOTER_HEADING_COLOR,
                        fontSize: "clamp(0.62rem, 0.72vw, 0.72rem)",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textDecoration: "none",
                        transition: "opacity 0.2s, color 0.2s",
                        lineHeight: 1.2,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      {item.label}
                    </a>
                    {item.sub &&
                      (item.label === "Our services" ? (
                        <FooterServicesLinks subs={item.sub} />
                      ) : (
                        <div className="flex min-w-0 max-w-full flex-col" style={{ gap: "0.35rem" }}>
                          {item.sub.map((sub) => (
                            <FooterSubLink key={sub.label} item={sub} />
                          ))}
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* ── BOTTOM ROW ────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 1, marginTop: "clamp(24px, 4vw, 48px)" }}>
        <div style={{
          width: "100%", height: "1px",
          background: "rgba(255,255,255,0.08)",
          marginBottom: "28px",
        }} />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <p style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "clamp(1rem, 1.6vw, 1.35rem)",
                fontWeight: 700, lineHeight: 1.25,
                letterSpacing: "-0.01em", margin: 0,
              }}>Your digital product</p>
              <p style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "clamp(1rem, 1.6vw, 1.35rem)",
                fontWeight: 700, lineHeight: 1.25,
                letterSpacing: "-0.01em", margin: 0,
              }}>partner in Qatar.</p>
            </div>
            <p style={{
              color: "rgba(255,255,255,0.28)",
              fontSize: "clamp(0.58rem, 0.65vw, 0.65rem)",
              fontWeight: 500, letterSpacing: "0.04em", margin: 0,
            }}>
              ©2026 Saqrih. All rights reserved.
            </p>
          </div>
          <a
            href="https://www.scrolllaunch.com/products/saqrih?ref=badge"
            target="_blank"
            rel="noopener"
            aria-label="Featured on ScrollLaunch"
            style={{ display: "inline-block", lineHeight: 0, flexShrink: 0 }}
          >
            <img
              src="https://www.scrolllaunch.com/api/badge/saqrih"
              alt="Featured on ScrollLaunch"
              width={220}
              height={48}
              loading="lazy"
              style={{ display: "block", width: 220, height: 48, maxWidth: "100%" }}
            />
          </a>
        </div>
      </div>

      </div>

      </div>

      {/* Continuation of Unlocking surface — slides up (opposite of RTS panel B rising over content). */}
      {animated ? (
        <div
          ref={veilRef}
          aria-hidden="true"
          className="icomat-footer-veil"
          style={{
            position: "absolute",
            top: "-4px",
            left: 0,
            right: 0,
            height: "calc(100% + 8px)",
            zIndex: 4,
            background: PRE_FOOTER_SURFACE,
            pointerEvents: "none",
            willChange: "transform",
          }}
        />
      ) : null}

      <style>{`
        .icomat-footer-reveal {
          isolation: isolate;
        }
        .icomat-footer-veil {
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
        }
        .footer-hover-line {
          position: relative;
          display: inline-block;
          width: fit-content;
          max-width: 100%;
          align-self: flex-start;
          vertical-align: top;
          padding-bottom: 3px;
        }
        .footer-hover-line::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 1px;
          background: currentColor;
          opacity: 0.9;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .footer-hover-line:hover::after,
        .footer-hover-line:focus-visible::after {
          transform: scaleX(1);
        }
        .footer-hover-line:focus-visible {
          outline: none;
        }
      `}</style>
    </footer>
  );
}