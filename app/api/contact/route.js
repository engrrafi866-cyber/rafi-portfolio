import { NextResponse } from "next/server";
import { sendGmailNotification } from "../../../lib/gmail.js";

export const runtime = "nodejs";

const json = (data, status = 200) => NextResponse.json(data, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
});

export async function POST(request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 8192) return json({ error: "Request is too large." }, 413);

  let body;
  try { body = await request.json(); }
  catch { return json({ error: "A valid JSON request is required." }, 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Invalid request." }, 400);

  const website = String(body.website || "");
  if (website) return json({ ok: true, message: "Thanks for your message." });

  const name = String(body.name || "").trim().replace(/\\s+/g, " ");
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim().replace(/[\\r\\n]+/g, " ");
  const message = String(body.message || "").trim();
  const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;

  if (name.length < 2 || name.length > 60) return json({ error: "Enter a name between 2 and 60 characters." }, 400);
  if (email.length > 254 || !emailPattern.test(email)) return json({ error: "Enter a valid email address." }, 400);
  if (subject.length < 2 || subject.length > 120) return json({ error: "Subject must be between 2 and 120 characters." }, 400);
  if (message.length < 3 || message.length > 3000) return json({ error: "Message must be between 3 and 3,000 characters." }, 400);

  try {
    await sendGmailNotification({
      subject: "Contact form: " + subject,
      replyTo: email,
      body: ["New contact form message", "", "Name: " + name, "Email: " + email, "", message].join("\\n")
    });
    return json({ ok: true, message: "Your message was sent successfully." });
  } catch (error) {
    console.error("Contact form Gmail notification failed:", error);
    return json({ error: "Email delivery is not ready yet. Please try again later." }, 503);
  }
}
