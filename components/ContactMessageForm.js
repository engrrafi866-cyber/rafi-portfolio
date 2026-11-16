"use client";

import { useState } from "react";

export default function ContactMessageForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "")
    };
    setSending(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");
      form.reset();
      setStatus("Message sent. A notification has been delivered to the portfolio owner.");
    } catch (error) {
      setStatus(error.message || "Your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-message-form" onSubmit={handleSubmit}>
      <div className="contact-form-field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" minLength={2} maxLength={60} autoComplete="name" required />
      </div>
      <div className="contact-form-field">
        <label htmlFor="contact-email">Your email</label>
        <input id="contact-email" name="email" type="email" maxLength={254} autoComplete="email" required />
      </div>
      <div className="contact-form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" name="subject" type="text" minLength={2} maxLength={120} placeholder="What is your message about?" required />
      </div>
      <div className="contact-form-field">
        <label htmlFor="contact-message">Your message</label>
        <textarea id="contact-message" name="message" rows={5} minLength={3} maxLength={3000} placeholder="Write your message here..." required />
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button button-yellow contact-form-submit" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send Message"}
      </button>
      <p className="contact-form-note" role="status" aria-live="polite">{status || "Your message will be sent securely to the portfolio owner's Gmail inbox."}</p>
    </form>
  );
}
