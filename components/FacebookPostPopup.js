"use client";

import { useEffect, useState } from "react";

const profileUrl = "https://www.facebook.com/rafiahammed66";

export default function FacebookPostPopup() {
  const [open, setOpen] = useState(false);
  const [profileImage, setProfileImage] = useState("/cv-profile-photo.jpg");

  useEffect(() => {
    setOpen(true);
    if (window.location.hostname.endsWith("github.io")) {
      setProfileImage("/rafi-portfolio/cv-profile-photo.jpg");
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!open) return null;

  return (
    <div
      className="facebook-post-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="facebook-post-popup-title"
      onMouseDown={() => setOpen(false)}
    >
      <div className="facebook-post-popup-panel" onMouseDown={(event) => event.stopPropagation()}>
        <div className="facebook-post-popup-header">
          <div>
            <p className="facebook-post-popup-kicker">Facebook profile</p>
            <h2 id="facebook-post-popup-title">Rafi Ahammed Ullas</h2>
          </div>
          <button
            className="facebook-post-popup-close"
            type="button"
            aria-label="Close Facebook profile popup"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="facebook-post-popup-frame">
          <div className="facebook-profile-preview">
            <img
              className="facebook-profile-photo"
              src={profileImage}
              alt="Rafi Ahammed Ullas"
              loading="eager"
            />
            <div className="facebook-profile-copy">
              <strong>Rafi Ahammed Ullas</strong>
              <span>Public Facebook profile</span>
            </div>
            <a
              className="facebook-post-fallback-button"
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View profile
            </a>
          </div>
        </div>

        <a
          className="facebook-post-popup-link"
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Facebook profile ↗
        </a>
      </div>
    </div>
  );
}
