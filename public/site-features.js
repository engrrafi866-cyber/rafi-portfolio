(() => {
  "use strict";

  function updateBangladeshClock() {
    const now = new Date();
    const timeText = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);
    const dateText = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(now);

    document.querySelectorAll("[data-bangladesh-clock]").forEach((element) => {
      element.textContent = timeText;
      element.dateTime = now.toISOString();
    });
    document.querySelectorAll("[data-bangladesh-date]").forEach((element) => {
      element.textContent = dateText + " · Bangladesh";
    });
  }

  function startClock() {
    updateBangladeshClock();
    window.setInterval(updateBangladeshClock, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startClock, { once: true });
  } else {
    startClock();
  }

  function initializeSiteMotion() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
      ".hero, .overview-card, .home-social-section, .activity-dashboard, .page-heading, .page-content > *, .cv-resume-header, .cv-card, .gallery-intro, .gallery-card, .contact-card, .footer-inner"
    );
    if (!targets.length) return;

    document.documentElement.classList.add("site-motion-ready");
    targets.forEach((element) => element.classList.add("site-reveal"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px"
    });

    targets.forEach((element) => observer.observe(element));
  }


  function initializeVisualCycle() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const themes = ["mint", "violet", "ocean"];
    const shapes = ["circle", "soft", "tilt"];
    const cardShapes = ["round", "soft", "angled"];
    let index = 0;

    const applyVisualState = () => {
      const theme = themes[index % themes.length];
      const shape = shapes[index % shapes.length];
      const cardShape = cardShapes[index % cardShapes.length];

      document.body.dataset.visualTheme = theme;
      document.querySelectorAll(".portrait-frame").forEach((frame) => {
        frame.dataset.shape = shape;
      });
      document.querySelectorAll(".gallery-card").forEach((card, cardIndex) => {
        card.dataset.shape = cardShapes[(index + cardIndex) % cardShapes.length];
      });

      index += 1;
    };

    applyVisualState();
    if (!reduceMotion) window.setInterval(applyVisualState, 10000);
  }

  initializeSiteMotion();
  initializeVisualCycle();

  const dashboard = document.querySelector("[data-analytics-dashboard]");
  if (!dashboard) return;

  const statusElement = dashboard.querySelector("[data-analytics-status]");
  const likeButton = dashboard.querySelector('[data-action="like"]');
  const shareButton = dashboard.querySelector('[data-action="share"]');
  const commentForm = dashboard.querySelector("[data-comment-form]");
  const commentStatus = dashboard.querySelector("[data-comment-status]");
  const commentSubmit = dashboard.querySelector("[data-comment-submit]");
  let visitorId = null;
  let liked = false;
  let busy = false;

  function setStatus(message, isError = false) {
    if (!statusElement) return;
    statusElement.textContent = message;
    statusElement.classList.toggle("is-error", Boolean(isError));
  }

  function makeVisitorId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
      const random = Math.random() * 16 | 0;
      const value = character === "x" ? random : (random & 3 | 8);
      return value.toString(16);
    });
  }

  function getVisitorId() {
    const storageKey = "rafi_portfolio_visitor_v1";
    try {
      let value = window.localStorage.getItem(storageKey);
      if (!value) {
        value = makeVisitorId();
        window.localStorage.setItem(storageKey, value);
      }
      return value;
    } catch {
      return makeVisitorId();
    }
  }

  async function api(action, extra = {}) {
    const response = await fetch("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({ action, visitorId, ...extra })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || "Portfolio activity is temporarily unavailable.");
    }
    return data;
  }

  function setStat(name, value) {
    dashboard.querySelectorAll('[data-stat-value="' + name + '"]').forEach((element) => {
      element.textContent = new Intl.NumberFormat("en-US").format(Number(value || 0));
    });
  }

  function setLikeState(value) {
    liked = Boolean(value);
    if (!likeButton) return;
    likeButton.setAttribute("aria-pressed", liked ? "true" : "false");
    const label = likeButton.querySelector("[data-like-label]");
    if (label) label.textContent = liked ? "♥ Liked" : "♡ Like";
    likeButton.classList.toggle("is-liked", liked);
  }

  async function refreshStats() {
    const query = visitorId ? "?visitorId=" + encodeURIComponent(visitorId) : "";
    const response = await fetch("/api/portfolio" + query, { cache: "no-store" });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.stats) {
      throw new Error(data.error || "Could not load portfolio statistics.");
    }
    setStat("visitors", data.stats.visitors);
    setStat("likes", data.stats.likes);
    setStat("shares", data.stats.shares);
    setStat("comments", data.stats.comments);
    setLikeState(data.liked);
  }

  async function copyPageLink() {
    const link = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(link);
      return;
    }

    const helper = document.createElement("textarea");
    helper.value = link;
    helper.setAttribute("readonly", "");
    helper.className = "activity-copy-helper";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    if (!copied) throw new Error("Copy was not available in this browser.");
  }

  async function initializeDashboard() {
    visitorId = getVisitorId();
    try {
      await api("visit");
      await refreshStats();
      setStatus("Live portfolio statistics are connected.");
    } catch (error) {
      console.error("Portfolio activity:", error);
      setStatus("Live statistics are temporarily unavailable. The rest of the website is working normally.", true);
      if (likeButton) likeButton.disabled = true;
    }
  }

  if (likeButton) {
    likeButton.addEventListener("click", async () => {
      if (busy || !visitorId) return;
      busy = true;
      likeButton.disabled = true;
      if (shareButton) shareButton.disabled = true;

      try {
        const result = await api("like");
        setLikeState(result.liked);
        await refreshStats();
        setStatus(result.liked ? "Thanks for liking the portfolio!" : "Your like was removed.");
      } catch (error) {
        console.error("Portfolio like:", error);
        setStatus("Your like could not be saved. Please try again.", true);
      } finally {
        busy = false;
        likeButton.disabled = false;
        if (shareButton) shareButton.disabled = false;
      }
    });
  }

  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      if (busy || !visitorId) return;
      busy = true;
      shareButton.disabled = true;
      if (likeButton) likeButton.disabled = true;

      try {
        if (navigator.share) {
          await navigator.share({
            title: document.title,
            text: "Visit my personal portfolio website.",
            url: window.location.href
          });
        } else {
          await copyPageLink();
        }

        const result = await api("share");
        await refreshStats();
        setStatus(result.counted === false
          ? "Website link shared. Your recent share was already counted."
          : "Thanks for sharing the website!");
      } catch (error) {
        if (error && error.name === "AbortError") return;
        console.error("Portfolio share:", error);
        setStatus("Could not share automatically. You can copy the website address from your browser.", true);
      } finally {
        busy = false;
        shareButton.disabled = false;
        if (likeButton) likeButton.disabled = false;
      }
    });
  }

  if (commentForm) {
    commentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!visitorId || (commentSubmit && commentSubmit.disabled)) return;
      const formData = new FormData(commentForm);
      const payload = {
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        message: String(formData.get("message") || ""),
        website: String(formData.get("website") || "")
      };
      if (commentSubmit) {
        commentSubmit.disabled = true;
        commentSubmit.textContent = "Sending…";
      }
      if (commentStatus) {
        commentStatus.textContent = "Sending your private message…";
        commentStatus.classList.remove("is-error");
      }
      try {
        const result = await api("comment", payload);
        commentForm.reset();
        if (commentStatus) commentStatus.textContent = result.message || "Your message has been sent.";
        await refreshStats();
        setStatus("A new private message was sent.");
      } catch (error) {
        if (commentStatus) {
          commentStatus.textContent = error.message || "Could not send your message. Please try again.";
          commentStatus.classList.add("is-error");
        }
      } finally {
        if (commentSubmit) {
          commentSubmit.disabled = false;
          commentSubmit.innerHTML = 'Send message <span aria-hidden="true">→</span>';
        }
      }
    });
  }

  initializeDashboard();
})();
