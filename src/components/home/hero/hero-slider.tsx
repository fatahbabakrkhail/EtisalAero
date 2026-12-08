"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const images = [
  "/images/etisal-cargo-hero.webp",
  "/images/etisal-airline-operations.webp",
  "/images/services/air-freight.webp",
] as const;

type HeroSliderProps = {
  label: string;
  previousLabel: string;
  nextLabel: string;
  slideLabels: readonly [string, string, string];
};

export function HeroSlider({
  label,
  previousLabel,
  nextLabel,
  slideLabels,
}: HeroSliderProps) {
  const [active, setActive] = useState(0);

  function move(offset: number) {
    setActive((current) => (current + offset + images.length) % images.length);
  }

  return (
    <div className="hero-photo" role="group" aria-label={label}>
      <div className="hero-slider">
        <Image
          src={images[active]}
          alt=""
          fill
          sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1023px) 54vw, (max-width: 1368px) calc(57vw - 82px), 696px"
          fetchPriority={active === 0 ? "high" : "auto"}
          loading="eager"
        />
        <button
          className="hero-slider-arrow hero-slider-prev"
          type="button"
          aria-label={previousLabel}
          onClick={() => move(-1)}
        >
          <ArrowLeft className="arrow" aria-hidden="true" />
        </button>
        <button
          className="hero-slider-arrow hero-slider-next"
          type="button"
          aria-label={nextLabel}
          onClick={() => move(1)}
        >
          <ArrowRight className="arrow" aria-hidden="true" />
        </button>
        <div className="hero-slider-dots">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={slideLabels[index]}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <span className="sr-only" aria-live="polite">{slideLabels[active]}</span>
      </div>
    </div>
  );
}
