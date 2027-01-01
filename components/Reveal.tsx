"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Blocks of a page, and the cards inside them, that slide up as they scroll into view.
const blocks = "main > section, main > nav, main > ul > li";
const cards = ".steps li, .others li, .guide-list li, .group dl > div, .home-accessories li, .scope li, .glance li, .values dl > div";

/** Only hides what is still below the screen, so nothing visible blinks, and nothing is hidden without JavaScript. */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(`${blocks}, ${cards}`)]
      .filter((el) => el.getBoundingClientRect().top > innerHeight);
    for (const el of els) {
      const siblings = el.matches(cards) ? [...el.parentElement!.children] : [el];
      el.style.setProperty("--delay", `${Math.min(siblings.indexOf(el), 5) * 80}ms`);
      el.dataset.reveal = "hidden";
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.reveal = "shown"; io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => { io.disconnect(); els.forEach((el) => { el.dataset.reveal = "shown"; }); };
  }, [path]);
  return null;
}
