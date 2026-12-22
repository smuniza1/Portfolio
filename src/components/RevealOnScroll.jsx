import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Fades page content in: everything already on screen fades in (one after another)
 * when a page opens, and the rest fades in as you scroll down to it.
 * Works on every page automatically. Header, footer and the image viewer are left alone.
 * To keep something from fading, give it the attribute data-no-reveal.
 */

// the blocks that fade in on their own (the outermost match wins, so a card fades as one piece)
const TARGETS = [
  "h1",
  "h2",
  "h3",
  "p",
  "figure",
  "img",
  "video",
  "iframe",
  "li",
  "dl",
  "table",
  "blockquote",
  "button",
  ".home-button",
  ".home-text-link",
  ".home-pill",
].join(",");

const STAGGER_MS = 70; // gap between items that appear together
const MAX_DELAY_MS = 420;

export default function RevealOnScroll() {
  const { pathname } = useLocation();

  // layout effect: runs before the browser paints the new page, so nothing flashes first
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (!("IntersectionObserver" in window)) return undefined;

    const main = document.querySelector("main");
    if (!main) return undefined;

    const all = [...main.querySelectorAll(TARGETS)];
    const chosen = new Set(all.filter((el) => !el.closest("[data-no-reveal]")));
    // keep only the outermost: skip anything inside another block that already fades
    const targets = [...chosen].filter((el) => {
      for (let p = el.parentElement; p && p !== main; p = p.parentElement) {
        if (chosen.has(p)) return false;
      }
      return true;
    });

    targets.forEach((el) => el.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        const showing = entries.filter((e) => e.isIntersecting);
        showing.forEach((entry, i) => {
          const el = entry.target;
          el.style.setProperty("--reveal-delay", `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`);
          el.classList.add("is-revealed");
          observer.unobserve(el);
          // once it has faded in, drop the classes so the element's own hover transitions work again
          const done = (ev) => {
            if (ev.target !== el || ev.propertyName !== "opacity") return;
            el.removeEventListener("transitionend", done);
            el.classList.remove("reveal", "is-revealed");
            el.style.removeProperty("--reveal-delay");
          };
          el.addEventListener("transitionend", done);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.classList.remove("reveal", "is-revealed");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
