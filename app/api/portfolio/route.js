import { NextResponse } from "next/server";
import tls from "node:tls";
import { getState, updateState } from "../../../lib/portfolio-store";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function sendGmailNotification({ name, email, message, createdAt }) {
  const gmailUser = process.env.GMAIL_SMTP_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;
  const recipient = process.env.PORTFOLIO_NOTIFY_EMAIL || gmailUser;
  if (!gmailUser || !gmailPassword || !recipient) {
    throw new Error("Gmail notification settings are missing.");
  }

  const socket = tls.connect({ host: "smtp.gmail.com", port: 465, servername: "smtp.gmail.com" });
  let buffer = "";
  let lines = [];
  const pending = [];
  const queued = [];
  let socketError = null;
  socket.setTimeout(15000);
  socket.on("timeout", () => socket.destroy(new Error("Gmail SMTP connection timed out.")));

  socket.on("data", (chunk) => {
    buffer += chunk.toString("utf8");
    let boundary;
    while ((boundary = buffer.indexOf("\r\n")) !== -1) {
      const line = buffer.slice(0, boundary);
      buffer = buffer.slice(boundary + 2);
      lines.push(line);
      if (/^\d{3} /.test(line)) {
        const reply = lines.join("\n");
        lines = [];
        const waiter = pending.shift();
        if (waiter) waiter(reply);
        else queued.push(reply);
      }
    }
  });

  socket.on("error", (error) => {
    socketError = error;
    while (pending.length) pending.shift()(null, error);
  });

  const readReply = () => new Promise((resolve, reject) => {
    if (socketError) return reject(socketError);
    if (queued.length) return resolve(queued.shift());
    pending.push((reply, error) => error ? reject(error) : resolve(reply));
  });
  const expect = async (codes) => {
    const reply = await readReply();
    if (!codes.includes(Number(reply?.slice(0, 3)))) {
      throw new Error("Gmail SMTP returned an unexpected response.");
    }
    return reply;
  };
  const command = async (value, codes) => {
    socket.write(value + "\r\n");
    return expect(codes);
  };

  try {
    await new Promise((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });
    await expect([220]);
    await command("EHLO portfolio.local", [250]);
    const auth = Buffer.from("\0" + gmailUser + "\0" + gmailPassword.replace(/\s/g, "")).toString("base64");
    await command("AUTH PLAIN " + auth, [235]);
    await command("MAIL FROM:<" + gmailUser + ">", [250]);
    await command("RCPT TO:<" + recipient + ">", [250, 251]);
    await command("DATA", [354]);

    const subject = Buffer.from("Portfolio message from " + name, "utf8").toString("base64");
    const body = [
      "New private message received on your portfolio",
      "",
      "From: " + name,
      "Reply to: " + email,
      "Received: " + createdAt,
      "",
      "Message:",
      message,
      "",
      "Use Reply in Gmail to respond directly to the sender."
    ].join("\n");
    const encodedBody = Buffer.from(body, "utf8").toString("base64").match(/.{1,76}/g).join("\r\n");
    const mail = [
      'From: "Portfolio Notifications" <' + gmailUser + ">",
      "To: " + recipient,
      "Reply-To: " + email,
      "Subject: =?UTF-8?B?" + subject + "?=",
      "Date: " + new Date().toUTCString(),
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      encodedBody
    ].join("\r\n");

    socket.write(mail + "\r\n.\r\n");
    await expect([250]);
    await command("QUIT", [221]);
  } finally {
    socket.end();
  }
}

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
    const name = String(body.name || "").trim().replace(/\s+/g, " ");
    const email = String(body.email || "").trim().toLowerCase();
    const message = String(body.message || "").trim();
    const website = String(body.website || "");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (website) return json({ ok: true, message: "Thanks for your message." });
    if (name.length < 2 || name.length > 60) return json({ error: "Please enter a name between 2 and 60 characters." }, 400);
    if (email.length > 254 || !emailPattern.test(email)) return json({ error: "Please enter a valid email address." }, 400);
    if (message.length < 3 || message.length > 1200) return json({ error: "Your message must be between 3 and 1,200 characters." }, 400);

    if (!process.env.GMAIL_SMTP_USER || !process.env.GMAIL_APP_PASSWORD) {
      return json({ error: "Email notifications are not configured yet. Please try again later." }, 503);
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

    try {
      await sendGmailNotification({ name, email, message, createdAt: savedComment.created_at });
    } catch (error) {
      console.error("Portfolio Gmail notification failed:", error);
      return json({ error: "Your message was saved, but the Gmail alert could not be sent. Please try again later." }, 502);
    }

    return json({ ok: true, message: "Your message was sent and a Gmail notification has been delivered." });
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
