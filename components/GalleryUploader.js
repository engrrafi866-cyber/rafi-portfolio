"use client";

import { useEffect, useState } from "react";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const manifestPath = assetPrefix + "/gallery/gallery-manifest.json";

function imagePath(image) {
  return image.src || (assetPrefix + "/gallery/" + encodeURIComponent(image.file));
}

export default function GalleryUploader() {
  const [images, setImages] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    fetch(manifestPath)
      .then((response) => response.ok ? response.json() : [])
      .then((records) => setImages(records))
      .catch(() => setImages([]));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((value) => (value + 1) % images.length);
      if (event.key === "ArrowLeft") setSelectedIndex((value) => (value - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedIndex, images.length]);

  const selected = selectedIndex === null ? null : images[selectedIndex];

  return (
    <section className="gallery-only-shell" aria-label="Photo gallery">
      <div className="gallery-only-grid">
        {images.map((image, index) => (
          <button
            className="gallery-only-tile"
            type="button"
            key={image.file}
            onClick={() => setSelectedIndex(index)}
            aria-label={"Open photo " + (index + 1)}
          >
            <img src={imagePath(image)} alt={image.alt || ""} loading="lazy" />
          </button>
        ))}
      </div>

      {selected ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Large photo view"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <button className="gallery-lightbox-close" type="button" onClick={() => setSelectedIndex(null)} aria-label="Close large photo">×</button>
          {images.length > 1 ? (
            <>
              <button className="gallery-lightbox-nav gallery-lightbox-prev" type="button" onClick={() => setSelectedIndex((value) => (value - 1 + images.length) % images.length)} aria-label="Previous photo">‹</button>
              <button className="gallery-lightbox-nav gallery-lightbox-next" type="button" onClick={() => setSelectedIndex((value) => (value + 1) % images.length)} aria-label="Next photo">›</button>
            </>
          ) : null}
          <img className="gallery-lightbox-image" src={imagePath(selected)} alt={selected.alt || ""} />
        </div>
      ) : null}
    </section>
  );
}
