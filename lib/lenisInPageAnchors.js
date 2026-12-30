/**
 * Smooth in-page anchor navigation when Lenis controls scroll.
 */

const HEADER_OFFSET = 96;

/**
 * @param {import("lenis").default | null | undefined} lenis
 * @param {{ root?: ParentNode }} [opts]
 * @returns {() => void}
 */
export function installLenisInPageAnchors(lenis, opts = {}) {
  if (typeof window === "undefined" || !lenis) return () => {};

  const root = opts.root ?? document;

  const scrollToId = (id, { immediate = false } = {}) => {
    if (!id) return;
    const el = document.getElementById(id);
    if (!el || typeof lenis.scrollTo !== "function") return;
    lenis.scrollTo(el, {
      offset: -HEADER_OFFSET,
      duration: immediate ? 0 : 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  };

  const scrollToHash = (hash, options) => {
    if (!hash || hash === "#") return;
    scrollToId(hash.replace(/^#/, ""), options);
  };

  const onClick = (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href^="#"]');
    if (!anchor || !root.contains(anchor)) return;
    const hash = anchor.getAttribute("href");
    if (!hash || hash === "#") return;
    const id = hash.slice(1);
    if (!document.getElementById(id)) return;
    e.preventDefault();
    if (window.location.hash !== hash) {
      history.pushState(null, "", hash);
    }
    scrollToHash(hash);
  };

  root.addEventListener("click", onClick, true);

  const onHashChange = () => scrollToHash(window.location.hash);
  window.addEventListener("hashchange", onHashChange);

  const initialTimers = [400, 1000, 2000].map((ms) =>
    window.setTimeout(
      () => scrollToHash(window.location.hash, { immediate: false }),
      ms,
    ),
  );

  return () => {
    root.removeEventListener("click", onClick, true);
    window.removeEventListener("hashchange", onHashChange);
    initialTimers.forEach((id) => window.clearTimeout(id));
  };
}