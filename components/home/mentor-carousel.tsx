"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface MentorCarouselProps {
  children: React.ReactNode;
  prevLabel: string;
  nextLabel: string;
}

// Scroll-snap carousel: native swipe/scroll on touch, arrow buttons on desktop.
export function MentorCarousel({ children, prevLabel, nextLabel }: MentorCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + 22 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="mentor-carousel">
      <div className="mentor-track" ref={trackRef} tabIndex={0}>
        {children}
      </div>
      <div className="mentor-carousel-nav">
        <button type="button" onClick={() => scrollByCard(-1)} disabled={!canPrev} aria-label={prevLabel}>
          ←
        </button>
        <button type="button" onClick={() => scrollByCard(1)} disabled={!canNext} aria-label={nextLabel}>
          →
        </button>
      </div>
    </div>
  );
}
