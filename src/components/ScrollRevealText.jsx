"use client";
import { useEffect, useRef } from "react";

const DIM = 0.15; // opacity of words not yet revealed

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport,
 * filling in line by line; scrolling back up reverses it.
 *
 * Progress runs from 0 when the paragraph's top reaches `start` (fraction of the
 * viewport height from the top) to 1 when it reaches `end`.
 * Opacity is set directly on the word spans (no React re-render per scroll frame).
 */
export default function ScrollRevealText({ text, className = "", start = 0.85, end = 0.3 }) {
  const ref = useRef(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll("[data-word]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, (vh * start - top) / (vh * (start - end))));
      const lit = progress * spans.length; // e.g. 12.4 => 12 words lit, 13th at 40%
      spans.forEach((s, i) => {
        const amount = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(DIM + (1 - DIM) * amount);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [start, end, text]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          data-word
          style={{ opacity: DIM, transition: "opacity 0.15s linear" }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
