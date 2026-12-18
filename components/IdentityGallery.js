"use client";

import { useEffect, useState } from "react";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const fallbackSlide = { file: "cv-profile-photo.jpg", title: "Rafi Ahammed Ullas" };

function imagePath(slide) {
  if (slide.src) return slide.src;
  if (slide.file === fallbackSlide.file) return assetPrefix + "/" + slide.file;
  return assetPrefix + "/gallery/" + encodeURIComponent(slide.file);
}

export default function IdentityGallery({ children }) {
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

  const current = slides[active] || fallbackSlide;
  const goTo = (direction) => {
    setActive((value) => (value + direction + slides.length) % slides.length);
  };

  return (
    <section className="identity-gallery-shell" aria-label="Profile gallery">
      <div className="identity-gallery-bg" aria-hidden="true">
        <img key={active} className="identity-gallery-image" src={imagePath(current)} alt="" />
      </div>
      <div className="identity-gallery-overlay" aria-hidden="true" />
      <button type="button" className="identity-gallery-arrow identity-gallery-arrow-prev" onClick={() => goTo(-1)} aria-label="Show previous gallery image">‹</button>
      <button type="button" className="identity-gallery-arrow identity-gallery-arrow-next" onClick={() => goTo(1)} aria-label="Show next gallery image">›</button>
      <div className="identity-gallery-meta" aria-live="polite">Gallery · {active + 1} of {slides.length}</div>
      <div className="identity-gallery-progress" aria-hidden="true">
        {slides.map((slide, index) => (
          <span key={slide.file || index} className={index === active ? "is-active" : ""} />
        ))}
      </div>
      {children}
    </section>
  );
}
