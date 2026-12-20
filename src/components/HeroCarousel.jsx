"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [
  {
    image: "https://ucarecdn.com/4eb70354-2e49-444e-b714-fb976ed33dd5/-/format/auto/",
    alt: "Youth group participating in martial arts training at Northern Youth Initiative",
  },
  {
    image: "https://ucarecdn.com/d43dc961-c564-4678-8b31-26cbe5453487/-/format/auto/",
    alt: "Youth sports team gathering at Moyale Sub-County headquarters",
  },
  {
    image: "https://ucarecdn.com/e50a304a-379e-4d78-a050-c9cd1483d7be/-/format/auto/",
    alt: "Agricultural training and farming initiative in Moyale",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Advance every 5s; restarting the timer when a dot is clicked.
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div
      className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-xl mb-16"
      aria-roledescription="carousel"
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={current !== index}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1} of ${SLIDES.length}`}
            aria-current={current === index}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-brand-gold" : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
