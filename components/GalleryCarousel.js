"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const manifestPath = assetPrefix + "/gallery/gallery-manifest.json";

export default function GalleryCarousel() {
  const [slides, setSlides] = useState([]);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetch(manifestPath)
      .then((response) => response.ok ? response.json() : [])
      .then((records) => {
        if (!mounted) return;
        setSlides(records);
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  function move(step) {
    setActive((value) => (value + step + slides.length) % slides.length);
  }

  const current = slides[active];

  return (
    <section className="home-gallery-section" aria-labelledby="home-gallery-title">
      <div className="home-gallery-heading">
        <div>
          <p className="eyebrow">Gallery</p>
          <h2 id="home-gallery-title">Photos, one by one</h2>
          <p>Selected photos appear here in a smooth automatic slideshow.</p>
        </div>
        <Link className="text-link" href="/gallery/">Open Gallery</Link>
      </div>

      {!ready ? (
        <div className="home-gallery-empty">Loading gallery photos…</div>
      ) : !current ? (
        <div className="home-gallery-empty">
          <strong>Gallery photos are being prepared</strong>
          <span>Check back soon for the next photo set.</span>
        </div>
      ) : (
        <div className="home-gallery-window" aria-live="polite">
          <figure className="home-gallery-slide" key={current.file}>
            <img src={current.src || (assetPrefix + "/gallery/" + encodeURIComponent(current.file))} alt={current.alt || current.title} />
            <figcaption>
              <span>{current.title}</span>
              <small>{active + 1} / {slides.length}</small>
            </figcaption>
          </figure>
          {slides.length > 1 ? (
            <>
              <button className="home-gallery-arrow home-gallery-prev" type="button" onClick={() => move(-1)} aria-label="Previous photo">‹</button>
              <button className="home-gallery-arrow home-gallery-next" type="button" onClick={() => move(1)} aria-label="Next photo">›</button>
              <div className="home-gallery-dots" aria-label="Choose a photo">
                {slides.map((slide, index) => (
                  <button
                    className={index === active ? "is-active" : ""}
                    type="button"
                    key={slide.file}
                    onClick={() => setActive(index)}
                    aria-label={"Show photo " + (index + 1)}
                    aria-current={index === active ? "true" : undefined}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>
      )}
    </section>
  );
}
