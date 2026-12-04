"use client";

import { useEffect } from "react";

// Port of the live theme's main.js for the homepage: reveal-on-scroll, story lightbox, event prefill.
// Everything is scoped to the element marked [data-home-root].
export function HomeEffects({ eventOptionValue }: { eventOptionValue: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-home-root]");
    if (!root) return;
    const cleanups: Array<() => void> = [];

    // Reveal what is already on screen first so adding `js` never hides visible content.
    root.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
    });
    root.classList.add("js");

    // Reveal on scroll
    const reveals = Array.from(root.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    // Story gallery lightbox
    const gallery = root.querySelector(".gallery");
    const lb = root.querySelector<HTMLElement>(".lightbox");
    if (gallery && lb) {
      const items = Array.from(gallery.querySelectorAll<HTMLButtonElement>("button"));
      const lbImg = lb.querySelector("img") as HTMLImageElement;
      let idx = 0;
      const show = (i: number) => {
        idx = (i + items.length) % items.length;
        const img = items[idx].querySelector("img") as HTMLImageElement;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
      };
      const closeLb = () => lb.classList.remove("open");
      const clickHandlers = items.map((it, i) => {
        const h = () => {
          show(i);
          lb.classList.add("open");
          lb.querySelector<HTMLElement>(".close")?.focus();
        };
        it.addEventListener("click", h);
        return h;
      });
      const onPrev = () => show(idx - 1);
      const onNext = () => show(idx + 1);
      const onBackdrop = (e: Event) => {
        if (e.target === lb) closeLb();
      };
      const onKey = (e: KeyboardEvent) => {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowLeft") show(idx - 1);
        if (e.key === "ArrowRight") show(idx + 1);
      };
      lb.querySelector(".close")?.addEventListener("click", closeLb);
      lb.querySelector(".prev")?.addEventListener("click", onPrev);
      lb.querySelector(".next")?.addEventListener("click", onNext);
      lb.addEventListener("click", onBackdrop);
      document.addEventListener("keydown", onKey);
      cleanups.push(() => {
        items.forEach((it, i) => it.removeEventListener("click", clickHandlers[i]));
        lb.querySelector(".close")?.removeEventListener("click", closeLb);
        lb.querySelector(".prev")?.removeEventListener("click", onPrev);
        lb.querySelector(".next")?.removeEventListener("click", onNext);
        lb.removeEventListener("click", onBackdrop);
        document.removeEventListener("keydown", onKey);
      });
    }

    // The event CTA preselects the event option in the lead form.
    const prefills = Array.from(root.querySelectorAll<HTMLElement>('[data-prefill="event"]'));
    const onPrefill = () => {
      const sel = root.querySelector<HTMLSelectElement>("#f-level");
      if (sel) sel.value = eventOptionValue;
    };
    prefills.forEach((a) => a.addEventListener("click", onPrefill));
    cleanups.push(() => prefills.forEach((a) => a.removeEventListener("click", onPrefill)));

    return () => {
      cleanups.forEach((fn) => fn());
      root.classList.remove("js");
    };
  }, [eventOptionValue]);

  return null;
}
