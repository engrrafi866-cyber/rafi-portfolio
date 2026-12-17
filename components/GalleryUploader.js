"use client";

import { useEffect, useState } from "react";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const manifestPath = assetPrefix + "/gallery/gallery-manifest.json";

export default function GalleryUploader() {
  const [images, setImages] = useState([]);
  const [status, setStatus] = useState("Loading gallery…");

  useEffect(() => {
    fetch(manifestPath)
      .then((response) => response.ok ? response.json() : [])
      .then((records) => {
        setImages(records);
        setStatus(records.length ? "" : "No gallery photos are available yet.");
      })
      .catch(() => setStatus("Gallery photos could not be loaded."));
  }, []);

  return (
    <section className="gallery-shell" aria-label="Owner-managed photo gallery">
      <div className="gallery-toolbar">
        <div>
          <p className="card-label">Owner-managed gallery</p>
          <p className="gallery-help">Public visitors can view the photos, but there is no public upload control. Only the site owner can add new photos through the private project repository.</p>
        </div>
        <span className="gallery-count">{images.length} photos</span>
      </div>

      {status ? <p className="gallery-message">{status}</p> : null}

      {images.length ? (
        <div className="gallery-grid">
          {images.map((image) => (
            <article className="gallery-item" key={image.file}>
              <img src={image.src || (assetPrefix + "/gallery/" + encodeURIComponent(image.file))} alt={image.alt || image.title} loading="lazy" />
              <div className="gallery-item-body">
                <h2>{image.title}</h2>
                <p>Optimized WebP · {image.width} × {image.height}</p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
