"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Montserrat } from "next/font/google";

import Header from "../../../components/icomat1/Header";
import FooterSection from "../../../components/icomat1/FooterSection";
import { installLenisInPageAnchors } from "../../../lib/lenisInPageAnchors";
import ToolsHubHero from "../../../components/tools/ToolsHubHero";
import ToolsGrid from "../../../components/tools/ToolsGrid";

gsap.registerPlugin(ScrollTrigger);

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export default function ToolsHubClient() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let lenis = null;
    let tickerFn = null;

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
    window.__lenis = lenis;
    const teardownAnchors = installLenisInPageAnchors(lenis, {
      root: document.getElementById("main-content") ?? document,
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      if (tickerFn) gsap.ticker.remove(tickerFn);
      teardownAnchors();
      if (window.__lenis === lenis) window.__lenis = null;
      lenis?.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      id="main-content"
      data-theme="dark"
      className={`icomat1-laygrotesk ${montserrat.variable}`}
      style={{ background: "#162D24", minHeight: "100vh", color: "#fff" }}
    >
      <Header quoteOpen={quoteOpen} setQuoteOpen={setQuoteOpen} />
      <ToolsHubHero />
      <ToolsGrid />
      <FooterSection />
    </div>
  );
}