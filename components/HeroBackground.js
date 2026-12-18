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

  const primary = slides[active] || fallbackSlide;
  const goTo = (index) => setActive((index + slides.length) % slides.length);

  return (
    <section className="hero hero-with-background" aria-labelledby="hero-title">
      <div className="hero-background-layer hero-media">
        <figure className="hero-media-card hero-media-primary">
          <img className="hero-background-image is-active" src={imagePath(primary)} alt="" aria-hidden="true" />
        </figure>
        <div className="hero-gallery-count" aria-live="polite">Photo Gallery · {active + 1} of {slides.length}</div>
        <button className="hero-gallery-arrow hero-gallery-prev" type="button" onClick={() => goTo(active - 1)} aria-label="Previous gallery photo">‹</button>
        <button className="hero-gallery-arrow hero-gallery-next" type="button" onClick={() => goTo(active + 1)} aria-label="Next gallery photo">›</button>
      </div>
      <div className="hero-background-shade" aria-hidden="true" />
      <div className="hero-background-progress" aria-label="Gallery slides">
        {slides.map((slide, index) => (
          <button key={slide.file || index} type="button" className={index === active ? "is-active" : ""} onClick={() => goTo(index)} aria-label={`Show gallery photo ${index + 1}`} />
        ))}
      </div>
      {children}
    </section>
  );
}
