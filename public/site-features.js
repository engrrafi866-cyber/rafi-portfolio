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

  // Reveal content as it enters the viewport. Content remains visible if motion is reduced or JS is unavailable.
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

  initializeSiteMotion();

  const dashboard = document.querySelector("[data-analytics-dashboard]");
  if (!dashboard) return;

  const configured = true;

  const statusElement = dashboard.querySelector("[data-analytics-status]");
  const likeButton = dashboard.querySelector('[data-action="like"]');
  const shareButton = dashboard.querySelector('[data-action="share"]');
  const commentForm = dashboard.querySelector("[data-comment-form]");
  const commentList = dashboard.querySelector("[data-comment-list]");
  let visitorId = null;
  let liked = false;
  let busy = false;

  function setStatus(message, isError) {
    if (!statusElement) return;
    statusElement.textContent = message;
    statusElement.classList.toggle("is-error", Boolean(isError));
  }

  function makeVisitorId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (character) {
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
    } catch (error) {
      return makeVisitorId();
    }
  }

  async function rpc(functionName, payload) {
    const p = payload || {};
    let response;
    if (functionName === "get_portfolio_stats" || functionName === "get_approved_portfolio_comments" || functionName === "is_portfolio_liked") {
      const query = p.p_visitor_id ? "?visitorId=" + encodeURIComponent(p.p_visitor_id) : "";
      response = await fetch("/api/portfolio" + query, { cache: "no-store" });
      if (!response.ok) throw new Error("Portfolio data request failed.");
      const data = await response.json();
      if (functionName === "get_portfolio_stats") return data.stats;
      if (functionName === "get_approved_portfolio_comments") return data.comments;
      return data.liked;
    }
    const actions = {
      record_portfolio_visit: { action: "visit", visitorId: p.p_visitor_id },
      toggle_portfolio_like: { action: "like", visitorId: p.p_visitor_id },
      record_portfolio_share: { action: "share", visitorId: p.p_visitor_id },
      submit_portfolio_comment: { action: "comment", visitorId: p.p_visitor_id, name: p.p_display_name, message: p.p_message }
    };
    const body = actions[functionName];
    if (!body) throw new Error("Unknown portfolio action.");
    response = await fetch("/api/portfolio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Portfolio action failed.");
    return functionName === "toggle_portfolio_like" ? data.liked : data;
  }

  function setStat(name, value) {
    dashboard.querySelectorAll('[data-stat-value="' + name + '"]').forEach((element) => {
      element.textContent = new Intl.NumberFormat("en-US").format(Number(value || 0));
    });
  }

  function renderComments(comments) {
    if (!commentList) return;
    commentList.replaceChildren();

    if (!Array.isArray(comments) || comments.length === 0) {
      const empty = document.createElement("p");
      empty.className = "activity-comment-empty";
      empty.textContent = "No approved comments yet. You can be the first.";
      commentList.appendChild(empty);
      return;
    }

    comments.forEach((comment) => {
      const item = document.createElement("article");
      item.className = "activity-comment-item";

      const heading = document.createElement("div");
      heading.className = "activity-comment-heading";

      const name = document.createElement("strong");
      name.textContent = comment.display_name || "Visitor";

      const date = document.createElement("time");
      const parsedDate = new Date(comment.created_at);
      date.dateTime = parsedDate.toISOString();
      date.textContent = new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(parsedDate);

      const message = document.createElement("p");
      message.textContent = comment.message || "";

      heading.append(name, date);
      item.append(heading, message);

      if (comment.admin_reply) {
        const reply = document.createElement("div");
        reply.className = "activity-comment-reply";
        const replyTitle = document.createElement("strong");
        replyTitle.textContent = "Rafi's reply";
        const replyMessage = document.createElement("p");
        replyMessage.textContent = comment.admin_reply;
        reply.append(replyTitle, replyMessage);
        item.appendChild(reply);
      }

      commentList.appendChild(item);
    });
  }

  async function refreshStats() {
    // One snapshot request supplies stats, approved comments, and this
    // visitor's like state instead of three separate Blob reads.
    const query = visitorId ? "?visitorId=" + encodeURIComponent(visitorId) : "";
    const response = await fetch("/api/portfolio" + query, { cache: "no-store" });
    if (!response.ok) throw new Error("Portfolio data request failed.");
    const snapshot = await response.json();
    setStat("visitors", snapshot.stats.visitors);
    setStat("likes", snapshot.stats.likes);
    setStat("comments", snapshot.stats.comments);
    setStat("shares", snapshot.stats.shares);
    renderComments(snapshot.comments);
    setLikeState(snapshot.liked);
  }

  function setLikeState(value) {
    liked = Boolean(value);
    if (!likeButton) return;
    likeButton.setAttribute("aria-pressed", liked ? "true" : "false");
    const label = likeButton.querySelector("[data-like-label]");
    if (label) label.textContent = liked ? "♥ Liked" : "♡ Like";
    likeButton.classList.toggle("is-liked", liked);
  }

  async function initializeDashboard() {
    if (!configured) {
      setStatus("Portfolio data service is not available yet. Please try again later.", true);
      if (likeButton) likeButton.disabled = true;
      if (commentForm) {
        commentForm.querySelectorAll("input, textarea, button").forEach((element) => {
          if (element.name !== "website") element.disabled = true;
        });
      }
      return;
    }

    visitorId = getVisitorId();

    try {
      await rpc("record_portfolio_visit", { p_visitor_id: visitorId });
      await refreshStats();
      setStatus("Live statistics are connected.");
    } catch (error) {
      console.error("Portfolio analytics:", error);
      setStatus("Could not load live statistics. Check the Vercel portfolio data service.", true);
    }
  }

  if (likeButton) {
    likeButton.addEventListener("click", async () => {
      if (!configured || busy || !visitorId) return;
      busy = true;
      likeButton.disabled = true;
      try {
        const result = await rpc("toggle_portfolio_like", { p_visitor_id: visitorId });
        setLikeState(result);
        await refreshStats();
        setStatus(result ? "Thanks for liking the portfolio!" : "Your like was removed.");
      } catch (error) {
        console.error("Portfolio like:", error);
        setStatus("Your like could not be saved. Please try again.", true);
      } finally {
        busy = false;
        likeButton.disabled = false;
      }
    });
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

  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      shareButton.disabled = true;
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

        if (configured && visitorId) {
          await rpc("record_portfolio_share", { p_visitor_id: visitorId });
          await refreshStats();
          setStatus("Thanks for sharing the website!");
        } else {
          setStatus("Website link shared. Share counts will be saved after analytics setup.");
        }
      } catch (error) {
        if (error && error.name === "AbortError") return;
        console.error("Portfolio share:", error);
        setStatus("Could not share automatically. You can copy the website address from your browser.", true);
      } finally {
        shareButton.disabled = false;
      }
    });
  }

  if (commentForm) {
    commentForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!configured || busy || !visitorId) return;

      const formData = new FormData(commentForm);
      if (String(formData.get("website") || "").trim()) return;

      const displayName = String(formData.get("name") || "").trim().slice(0, 40);
      const message = String(formData.get("message") || "").trim();

      if (message.length < 2 || message.length > 500) {
        setStatus("Please write a comment between 2 and 500 characters.", true);
        return;
      }

      const submitButton = commentForm.querySelector('button[type="submit"]');
      busy = true;
      if (submitButton) submitButton.disabled = true;

      try {
        await rpc("submit_portfolio_comment", {
          p_visitor_id: visitorId,
          p_display_name: displayName,
          p_message: message
        });
        commentForm.reset();
        await refreshStats();
        setStatus("Thank you! Your comment was submitted and will appear after review.");
      } catch (error) {
        console.error("Portfolio comment:", error);
        setStatus("Your comment could not be submitted. Please try again.", true);
      } finally {
        busy = false;
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  initializeDashboard();
})();
