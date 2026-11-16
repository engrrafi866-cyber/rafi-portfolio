"use client";

import { useState } from "react";

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1) return "0 B";
  const units = ["B", "KB", "MB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return (bytes / (1024 ** index)).toFixed(index === 0 ? 0 : 1) + " " + units[index];
}

export default function MediaUploader() {
  const [password, setPassword] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (!file || !password || busy) return;
    const formElement = event.currentTarget;
    setBusy(true);
    setError("");
    setResult(null);

    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/media/upload", {
        method: "POST",
        headers: { "x-admin-password": password },
        body
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Upload failed.");
      setResult(data);
      setFile(null);
      formElement.reset();
    } catch (reason) {
      setError(reason.message || "Upload failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="media-uploader-card">
      <p className="eyebrow">PRIVATE MEDIA TOOLS</p>
      <h2>Upload an image</h2>
      <p>Images are automatically resized to a maximum of 2200 × 2200 px and converted to WebP before storage.</p>
      <form onSubmit={submit} className="media-uploader-form">
        <label htmlFor="media-admin-password">Admin password</label>
        <input id="media-admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <label htmlFor="media-file">Choose image</label>
        <input id="media-file" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/tiff" onChange={(event) => setFile(event.target.files?.[0] || null)} required />
        <p className="media-uploader-hint">JPG, PNG, WebP, AVIF or TIFF · up to 12 MB before compression</p>
        <button className="button button-yellow" type="submit" disabled={!file || !password || busy}>{busy ? "Optimizing…" : "Optimize and upload"}</button>
      </form>
      {error ? <p className="media-uploader-error" role="alert">{error}</p> : null}
      {result ? (
        <div className="media-uploader-result" role="status">
          <strong>Image saved as WebP</strong>
          <p>{formatBytes(result.originalBytes)} → {formatBytes(result.compressedBytes)} ({Math.max(0, Math.round((1 - result.compressedBytes / result.originalBytes) * 100))}% smaller)</p>
          <a href={result.url} target="_blank" rel="noopener noreferrer">Open optimized image</a>
          <button type="button" onClick={() => navigator.clipboard.writeText(new URL(result.url, window.location.origin).toString())}>Copy image URL</button>
        </div>
      ) : null}
    </section>
  );
}
