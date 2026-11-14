"use client";

export default function ContactMessageForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!subject || !message) return;

    const body = [
      message,
      "",
      "Sent from the contact form on Rafi Ahammed Ullas's portfolio."
    ].join("\n");

    window.location.href =
      "mailto:engrrafi866@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  return (
    <form className="contact-message-form" onSubmit={handleSubmit}>
      <div className="contact-form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={100}
          placeholder="What is your message about?"
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={3000}
          placeholder="Write your message here..."
          required
        />
      </div>

      <button className="button button-yellow contact-form-submit" type="submit">
        Open Email App
      </button>
      <p className="contact-form-note">
        This form opens your device's email app. Your message is not stored on this website.
        If no email app opens, use the email link above.
      </p>
    </form>
  );
}
