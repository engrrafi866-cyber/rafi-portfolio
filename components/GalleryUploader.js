"use client";

import { useEffect, useRef, useState } from "react";

const DB_NAME = "rafi-portfolio-gallery";
const STORE_NAME = "images";
const MAX_DIMENSION = 1800;
const WEBP_QUALITY = 0.9;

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

function getStoredImages() {
  return openGalleryDb().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      database.close();
      resolve(request.result.sort((a, b) => b.createdAt - a.createdAt));
    };
    request.onerror = () => {
      database.close();
      reject(request.error || new Error("Could not read gallery images."));
    };
  }));
}

function saveStoredImage(record) {
  return openGalleryDb().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(record);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not save this image."));
    };
  }));
}

function removeStoredImage(id) {
  return openGalleryDb().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not remove this image."));
    };
  }));
}

function clearStoredImages() {
  return openGalleryDb().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).clear();
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Could not clear the gallery."));
    };
  }));
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const source = URL.createObjectURL(file);
    const image = new window.Image();

    image.onload = () => {
      URL.revokeObjectURL(source);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(source);
      reject(new Error("This image could not be read."));
    };
    image.src = source;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The browser could not compress this image."));
    }, type, quality);
  });
}

async function compressImage(file) {
  const image = await readImage(file);
  const originalWidth = image.naturalWidth || image.width;
  const originalHeight = image.naturalHeight || image.height;
  const longestSide = Math.max(originalWidth, originalHeight);
  const scale = Math.min(1, MAX_DIMENSION / longestSide);
  const width = Math.max(1, Math.round(originalWidth * scale));
  const height = Math.max(1, Math.round(originalHeight * scale));
  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { alpha: true });
  if (!context) throw new Error("Canvas compression is not supported.");
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);

  let blob;
  try {
    blob = await canvasToBlob(canvas, "image/webp", WEBP_QUALITY);
  } catch {
    blob = await canvasToBlob(canvas, "image/jpeg", 0.9);
  }

  const output = blob.size < file.size ? blob : file;

  return {
    blob: output,
    width,
    height,
    originalSize: file.size,
    compressedSize: output.size
  };
}

function formatBytes(value) {
  if (value < 1024) return value + " B";
  if (value < 1024 * 1024) return (value / 1024).toFixed(0) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}

function makeId() {
  if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
  return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
}

export default function GalleryUploader() {
  const [images, setImages] = useState([]);
  const [busy, setBusy] = useState(false);
  const objectUrls = useRef(new Set());
  const [message, setMessage] = useState("");
  const [storageError, setStorageError] = useState("");

  function createObjectUrl(blob) {
    const source = URL.createObjectURL(blob);
    objectUrls.current.add(source);
    return source;
  }

  function revokeObjectUrl(source) {
    URL.revokeObjectURL(source);
    objectUrls.current.delete(source);
  }

  useEffect(() => {
    let active = true;

    getStoredImages()
      .then((records) => {
        if (!active) return;
        setImages(records.map((record) => ({ ...record, src: createObjectUrl(record.blob) })));
      })
      .catch((error) => {
        if (active) setStorageError(error.message);
      });

    return () => {
      active = false;
      objectUrls.current.forEach((source) => URL.revokeObjectURL(source));
      objectUrls.current.clear();
    };
  }, []);

  async function handleUpload(event) {
    const files = Array.from(event.target.files || []).filter((file) => file.type.startsWith("image/"));
    event.target.value = "";
    if (!files.length) return;

    setBusy(true);
    setMessage("");

    const added = [];
    try {
      for (const file of files) {
        const compressed = await compressImage(file);
        const record = {
          id: makeId(),
          name: file.name,
          type: compressed.blob.type || file.type,
          blob: compressed.blob,
          width: compressed.width,
          height: compressed.height,
          originalSize: compressed.originalSize,
          compressedSize: compressed.compressedSize,
          createdAt: Date.now()
        };

        await saveStoredImage(record);
        added.push({ ...record, src: createObjectUrl(record.blob) });
      }

      setImages((current) => [...added, ...current]);
      setMessage(added.length === 1 ? "1 photo added and optimized." : added.length + " photos added and optimized.");
    } catch (error) {
      setMessage(error.message || "The photos could not be added.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(image) {
    try {
      await removeStoredImage(image.id);
      revokeObjectUrl(image.src);
      setImages((current) => current.filter((item) => item.id !== image.id));
    } catch (error) {
      setMessage(error.message || "The photo could not be removed.");
    }
  }

  async function handleClear() {
    if (!window.confirm("Remove all saved gallery photos from this browser?")) return;

    try {
      await clearStoredImages();
      images.forEach((image) => revokeObjectUrl(image.src));
      setImages([]);
      setMessage("Gallery cleared.");
    } catch (error) {
      setMessage(error.message || "The gallery could not be cleared.");
    }
  }

  return (
    <section className="gallery-shell" aria-label="Photo gallery">
      <div className="gallery-toolbar">
        <div>
          <p className="card-label">Private browser gallery</p>
          <p className="gallery-help">Photos are resized to a maximum of 1800px and saved as high-quality WebP when supported.</p>
        </div>
        <div className="gallery-actions">
          <label className="button button-primary gallery-upload-button">
            <input type="file" accept="image/*" multiple onChange={handleUpload} disabled={busy} />
            {busy ? "Optimizing…" : "Add photos"}
          </label>
          {images.length ? <button className="button button-secondary" type="button" onClick={handleClear}>Clear gallery</button> : null}
        </div>
      </div>

      {storageError ? <p className="gallery-message gallery-error">{storageError}</p> : null}
      {message ? <p className="gallery-message" role="status">{message}</p> : null}

      {images.length ? (
        <div className="gallery-grid">
          {images.map((image) => (
            <article className="gallery-item" key={image.id}>
              <img src={image.src} alt={image.name} loading="lazy" />
              <div className="gallery-item-body">
                <h2>{image.name}</h2>
                <p>{image.width} × {image.height} · {formatBytes(image.compressedSize)}</p>
                <div className="gallery-item-actions">
                  <a className="text-link" href={image.src} download={image.name}>Download</a>
                  <button type="button" onClick={() => handleDelete(image)}>Remove</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="gallery-empty">
          <p className="card-label">Your gallery is empty</p>
          <h2>Add your first photos</h2>
          <p>Choose one or more images. They will be compressed in your browser before being saved.</p>
        </div>
      )}
    </section>
  );
}
