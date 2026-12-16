"use client";

import { useEffect, useState } from "react";

const postUrl = "https://www.facebook.com/photo/?fbid=122124782727322653&set=a.122097944673322653";
const embedUrl = `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(postUrl)}&show_text=true&width=500`;

export default function FacebookPostPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);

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
            <p className="facebook-post-popup-kicker">Latest Facebook post</p>
            <h2 id="facebook-post-popup-title">Rafi Ahammed Ullas</h2>
          </div>
          <button
            className="facebook-post-popup-close"
            type="button"
            aria-label="Close Facebook post popup"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="facebook-post-popup-frame">
          <iframe
            src={embedUrl}
            title="Facebook post by Rafi Ahammed Ullas"
            loading="eager"
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>

        <a
          className="facebook-post-popup-link"
          href={postUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open post on Facebook ↗
        </a>
      </div>
    </div>
  );
}
