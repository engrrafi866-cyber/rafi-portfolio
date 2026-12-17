"use client";

import { useEffect, useState } from "react";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const fallbackSlide = { file: "cv-profile-photo.jpg", title: "Rafi Ahammed Ullas", alt: "Rafi Ahammed Ullas" };

function imagePath(slide) {
  if (slide.src) return slide.src;
  if (slide.file === fallbackSlide.file) return assetPrefix + "/" + slide.file;
  return assetPrefix + "/gallery/" + encodeURIComponent(slide.file);
}

export default function HeroBackground({ children }) {
  const [slides, setSlides] = useState([fallbackSlide]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let mounted = true;
    fetch(assetPrefix + "/gallery/gallery-manifest.json")
      .then((response) => response.ok ? response.json() : [])
      .then((records) => {
        if (mounted && records.length) setSlides(records);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero hero-with-background" aria-labelledby="hero-title">
      <div className="hero-background-layer" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={slide.file}
            className={"hero-background-image" + (index === active ? " is-active" : "")}
            src={imagePath(slide)}
            alt=""
          />
        ))}
      </div>
      <div className="hero-background-shade" aria-hidden="true" />
      <div className="hero-background-progress" aria-hidden="true">
        {slides.map((slide, index) => (
          <span key={slide.file} className={index === active ? "is-active" : ""} />
        ))}
      </div>
      {children}
    </section>
  );
}
