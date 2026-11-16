import { NextResponse } from "next/server";
import tls from "node:tls";


export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

async function supabaseRpc(functionName, payload = {}) {
  const supabaseUrlRaw = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseUrl = supabaseUrlRaw.endsWith("/") ? supabaseUrlRaw.slice(0, -1) : supabaseUrlRaw;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  if (!supabaseUrl || !anonKey) {
    throw new Error("Portfolio database connection is not configured.");
  }

  const response = await fetch(supabaseUrl + "/rest/v1/rpc/" + functionName, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: "Bearer " + anonKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload),
    cache: "no-store"
  });

  const responseText = await response.text();
  if (!response.ok) {
    console.error("Portfolio database RPC failed:", functionName, response.status, responseText.slice(0, 300));
    throw new Error("Portfolio database request failed.");
  }
  return responseText ? JSON.parse(responseText) : null;
}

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
    const statusCode = Number(reply?.slice(0, 3));
    if (!codes.includes(statusCode)) {
      throw new Error("Gmail SMTP returned status " + (Number.isFinite(statusCode) ? statusCode : "unknown") + ".");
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
    const visitorId = request.nextUrl.searchParams.get("visitorId") || "";
    const stats = await supabaseRpc("get_portfolio_stats");
    const liked = UUID_PATTERN.test(visitorId)
      ? await supabaseRpc("is_portfolio_liked", { p_visitor_id: visitorId })
      : false;
    return json({ stats, liked: Boolean(liked) });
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

    const createdAt = new Date().toISOString();
    let canSend;
    try {
      canSend = await supabaseRpc("claim_portfolio_message_slot", { p_visitor_id: visitorId });
    } catch (error) {
      console.error("Portfolio message cooldown failed:", error);
      return json({ error: "Your message could not be processed. Please try again later." }, 503);
    }
    if (!canSend) {
      return json({ error: "Please wait one minute before sending another message." }, 429);
    }

    try {
      await sendGmailNotification({ name, email, message, createdAt });
    } catch (error) {
      console.error("Portfolio Gmail notification failed:", error);
      return json({ error: "The Gmail alert could not be sent. Please try again later." }, 502);
    }

    try {
      await supabaseRpc("record_portfolio_private_message", { p_visitor_id: visitorId });
    } catch (error) {
      // The message has already been emailed. Do not ask the visitor to resend it.
      console.error("Portfolio private-message counter update failed:", error);
    }

    return json({ ok: true, message: "Your private message was sent and a Gmail notification has been delivered." });
  }

  try {
    if (action === "visit") {
      await supabaseRpc("record_portfolio_visit", { p_visitor_id: visitorId });
      return json({ ok: true });
    }

    if (action === "like") {
      const liked = await supabaseRpc("toggle_portfolio_like", { p_visitor_id: visitorId });
      return json({ ok: true, liked: Boolean(liked) });
    }

    const counted = await supabaseRpc("record_portfolio_share", { p_visitor_id: visitorId });
    return json({ ok: true, counted: Boolean(counted) });
  } catch (error) {
    console.error("Portfolio activity write failed:", error);
    return json({ error: "Could not save this activity. Please try again later." }, 503);
  }
}
