"use client";

import { useEffect, useRef, useState } from "react";

const postUrl = "https://www.facebook.com/photo/?fbid=122124782727322653&set=a.122097944673322653";
const oembedUrl = `https://graph.facebook.com/v27.0/oembed_post?url=${encodeURIComponent(postUrl)}&maxwidth=500&omitscript=true`;

export default function FacebookPostPopup() {
  const [open, setOpen] = useState(false);
  const [embedSrc, setEmbedSrc] = useState("");
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const embedRef = useRef(null);

  useEffect(() => {
    setOpen(true);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    let cancelled = false;

    const parseFacebookPost = () => {
      if (window.FB && embedRef.current) {
        window.FB.XFBML.parse(embedRef.current);
        window.setTimeout(() => {
          if (!cancelled && embedRef.current?.querySelector("iframe")) setEmbedLoaded(true);
        }, 1800);
      }
    };

    const loadSdkFallback = () => {
      const existingScript = document.querySelector("script[data-facebook-sdk]");
      if (window.FB) {
        parseFacebookPost();
      } else if (existingScript) {
        existingScript.addEventListener("load", parseFacebookPost, { once: true });
      } else {
        const script = document.createElement("script");
        script.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v18.0";
        script.async = true;
        script.defer = true;
        script.crossOrigin = "anonymous";
        script.dataset.facebookSdk = "true";
        script.addEventListener("load", parseFacebookPost, { once: true });
        document.body.appendChild(script);
      }
    };

    const loadOembed = async () => {
      try {
        const response = await fetch(oembedUrl, { headers: { Accept: "application/json" } });
        if (!response.ok) return false;
        const data = await response.json();
        const html = String(data?.html || "");
        const match = html.match(/<iframe[^>]+src=["']([^"']+)/i);
        const src = match?.[1]?.replace(/&amp;/g, "&");
        if (src && !cancelled) {
          setEmbedSrc(src);
          setEmbedLoaded(true);
          return true;
        }
      } catch {
        // Facebook may block oEmbed requests; the direct link remains available.
      }
      return false;
    };

    loadOembed().then((loaded) => {
      if (!loaded && !cancelled) loadSdkFallback();
    });

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", handleKeyDown);
    };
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
          {!embedLoaded && (
            <div className="facebook-post-fallback">
              <span className="facebook-post-fallback-icon" aria-hidden="true">f</span>
              <div>
                <strong>Facebook photo post</strong>
                <p>এই পোস্টটি Facebook-এ দেখতে নিচের বাটনে চাপুন।</p>
              </div>
              <a
                className="facebook-post-fallback-button"
                href={postUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View post
              </a>
            </div>
          )}

          <div
            ref={embedRef}
            className={`facebook-post-embed${embedLoaded ? " is-loaded" : ""}`}
            aria-hidden={!embedLoaded}
          >
            {embedSrc ? (
              <iframe
                src={embedSrc}
                title="Facebook post by Rafi Ahammed Ullas"
                loading="eager"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            ) : (
              <div
                className="fb-post"
                data-href={postUrl}
                data-width="500"
                data-show-text="true"
              />
            )}
          </div>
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
