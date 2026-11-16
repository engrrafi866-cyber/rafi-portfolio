import { NextResponse } from "next/server";
import { getState, updateState } from "../../../lib/portfolio-store";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (data, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });

export async function GET(request) {
  try {
    const state = await getState();
    const visitorId = request.nextUrl.searchParams.get("visitorId") || "";
    return json({
      stats: {
        visitors: Number(state.visitors) || 0,
        likes: Array.isArray(state.likes) ? state.likes.length : 0,
        shares: Number(state.shares) || 0,
        comments: Array.isArray(state.comments) ? state.comments.length : 0
      },
      liked: UUID_PATTERN.test(visitorId) && state.likes.includes(visitorId)
    });
  } catch (error) {
    console.error("Portfolio stats read failed:", error);
    return json({ error: "Portfolio statistics are temporarily unavailable." }, 503);
  }
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 8192) {
    return json({ error: "Request is too large." }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "A valid JSON request is required." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid request." }, 400);
  }

  const visitorId = String(body.visitorId || "");
  const action = String(body.action || "");

  if (!UUID_PATTERN.test(visitorId)) {
    return json({ error: "Invalid visitor ID." }, 400);
  }
  if (!["visit", "like", "share", "comment"].includes(action)) {
    return json({ error: "Unsupported activity action." }, 400);
  }

  if (action === "comment") {
    const name = String(body.name || "").trim().replace(/\\s+/g, " ");
    const email = String(body.email || "").trim().toLowerCase();
    const message = String(body.message || "").trim();
    const website = String(body.website || "");
    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
    if (website) return json({ ok: true, message: "Thanks for your message." });
    if (name.length < 2 || name.length > 60) return json({ error: "Please enter a name between 2 and 60 characters." }, 400);
    if (email.length > 254 || !emailPattern.test(email)) return json({ error: "Please enter a valid email address." }, 400);
    if (message.length < 3 || message.length > 1200) return json({ error: "Your message must be between 3 and 1,200 characters." }, 400);

    const apiKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.PORTFOLIO_NOTIFY_EMAIL;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !notifyEmail || !fromEmail) {
      return json({ error: "Message notifications are not configured yet. Please try again later." }, 503);
    }

    const now = Date.now();
    let savedComment;
    try {
      await updateState((state) => {
        state.comments = Array.isArray(state.comments) ? state.comments : [];
        state.commentCooldowns = state.commentCooldowns && typeof state.commentCooldowns === "object" ? state.commentCooldowns : {};
        const lastSent = Number(state.commentCooldowns[visitorId]) || 0;
        if (now - lastSent < 60000) throw new Error("COMMENT_RATE_LIMIT");
        savedComment = {
          id: Number(state.nextCommentId) || 1,
          display_name: name,
          email,
          message,
          created_at: new Date(now).toISOString()
        };
        state.comments.push(savedComment);
        state.nextCommentId = savedComment.id + 1;
        state.commentCooldowns[visitorId] = now;
        for (const [id, timestamp] of Object.entries(state.commentCooldowns)) {
          if (now - Number(timestamp) > 86400000) delete state.commentCooldowns[id];
        }
        return state;
      });
    } catch (error) {
      if (error?.message === "COMMENT_RATE_LIMIT") return json({ error: "Please wait one minute before sending another message." }, 429);
      console.error("Portfolio comment save failed:", error);
      return json({ error: "Your message could not be saved. Please try again." }, 503);
    }

    const safe = (value) => value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
    const textBody = `New private portfolio message\\n\\nFrom: ${name}\\nReply to: ${email}\\nDate: ${savedComment.created_at}\\n\\nMessage:\\n${message}\\n\\nReply directly to this email to respond.`;
    const htmlBody = `<h2>New private portfolio message</h2><p><b>From:</b> ${safe(name)}</p><p><b>Reply to:</b> ${safe(email)}</p><p><b>Date:</b> ${safe(savedComment.created_at)}</p><hr/><p style="white-space:pre-wrap">${safe(message)}</p><p>Reply directly to this email to respond.</p>`;
    try {
      const mailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          reply_to: email,
          subject: `Portfolio message from ${name}`,
          text: textBody,
          html: htmlBody
        })
      });
      if (!mailResponse.ok) {
        const details = await mailResponse.text();
        console.error("Portfolio email notification failed:", mailResponse.status, details.slice(0, 500));
        return json({ error: "Your message was saved, but the email alert could not be sent. Please try again later." }, 502);
      }
    } catch (error) {
      console.error("Portfolio email notification error:", error);
      return json({ error: "Your message was saved, but the email alert could not be sent. Please try again later." }, 502);
    }
    return json({ ok: true, message: "Thanks! Your message was sent and an email alert has been delivered." });
  }

  const now = Date.now();
  let result = { liked: null, counted: true };

  try {
    await updateState((state) => {
      state.visitorIds = Array.isArray(state.visitorIds) ? state.visitorIds : [];
      state.likes = Array.isArray(state.likes) ? state.likes : [];
      state.visitors = Math.max(0, Number(state.visitors) || 0);
      state.shares = Math.max(0, Number(state.shares) || 0);
      state.shareCooldowns =
        state.shareCooldowns && typeof state.shareCooldowns === "object"
          ? state.shareCooldowns
          : {};
      state.comments = Array.isArray(state.comments) ? state.comments : [];

      if (action === "visit") {
        if (!state.visitorIds.includes(visitorId)) {
          state.visitorIds.push(visitorId);
          state.visitors += 1;
        }
      } else if (action === "like") {
        const index = state.likes.indexOf(visitorId);
        if (index >= 0) {
          state.likes.splice(index, 1);
        } else {
          state.likes.push(visitorId);
        }
        result.liked = state.likes.includes(visitorId);
      } else if (action === "share") {
        const lastShareAt = Number(state.shareCooldowns[visitorId]) || 0;
        if (now - lastShareAt < 30000) {
          result.counted = false;
        } else {
          state.shares += 1;
          state.shareCooldowns[visitorId] = now;
        }

        for (const [id, timestamp] of Object.entries(state.shareCooldowns)) {
          if (now - Number(timestamp) > 86400000) {
            delete state.shareCooldowns[id];
          }
        }
      }

      return state;
    });

    return json({ ok: true, ...result });
  } catch (error) {
    console.error("Portfolio activity write failed:", error);
    return json({ error: "Could not save this activity. Please try again later." }, 503);
  }
}
