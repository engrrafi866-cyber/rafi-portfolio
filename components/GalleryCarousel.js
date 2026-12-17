"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const DB_NAME = "rafi-portfolio-gallery";
const STORE_NAME = "images";

function openGalleryDb() {
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.reject(new Error("Browser storage is not available."));
  }

  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open gallery storage."));
  });
}

function getGalleryRecords() {
  return openGalleryDb().then((database) => new Promise((resolve, reject) => {
    const request = database.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => {
      database.close();
      resolve(request.result.sort((a, b) => b.createdAt - a.createdAt));
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error("Could not read gallery photos."));
    };
  }));
}

export default function GalleryCarousel() {
  const [slides, setSlides] = useState([]);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const objectUrls = useRef(new Set());

  useEffect(() => {
    let mounted = true;

    getGalleryRecords()
      .then((records) => {
        if (!mounted) return;
        setSlides(records.map((record) => {
          const src = URL.createObjectURL(record.blob);
          objectUrls.current.add(src);
          return { ...record, src };
        }));
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });

    return () => {
      mounted = false;
      objectUrls.current.forEach((source) => URL.revokeObjectURL(source));
      objectUrls.current.clear();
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
          <p>Uploaded gallery photos appear here in a smooth automatic slideshow.</p>
        </div>
        <Link className="text-link" href="/gallery/">Open Gallery</Link>
      </div>

      {!ready ? (
        <div className="home-gallery-empty">Loading gallery photos…</div>
      ) : !current ? (
        <div className="home-gallery-empty">
          <strong>Add photos to start the slideshow</strong>
          <span>Open Gallery and choose one or more photos.</span>
          <Link className="button button-secondary" href="/gallery/">Add photos</Link>
        </div>
      ) : (
        <div className="home-gallery-window" aria-live="polite">
          <figure className="home-gallery-slide" key={current.id}>
            <img src={current.src} alt={current.name} />
            <figcaption>
              <span>{current.name}</span>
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
                    key={slide.id}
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
