import PageLayout from "../../components/PageLayout";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="GET IN TOUCH"
      title="Contact"
      intro="Thanks for visiting my website. If you’d like to connect about technology, learning, creative work, or collaboration, you can reach me through the professional channels below."
    >
      <section className="prose-section">
        <h2>Contact details</h2>
        <div className="info-card contact-card">
          <p className="card-label">PROFESSIONAL EMAIL</p>
          <h2>
            <a href="mailto:engrrafi866@gmail.com">engrrafi866@gmail.com</a>
          </h2>
          <p>For professional enquiries and messages.</p>
        </div>
      </section>

      <section className="prose-section">
        <h2>Connect with me</h2>
        <div className="two-column-grid">
          <article className="info-card">
            <h2>Facebook</h2>
            <p>Find and connect with me on Facebook.</p>
            <a
              href="https://www.facebook.com/rafiahammed66"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Facebook profile →
            </a>
          </article>

          <article className="info-card">
            <h2>LinkedIn</h2>
            <p>View my professional profile and background.</p>
            <a
              href="https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit LinkedIn profile →
            </a>
          </article>
        </div>
      </section>

      <p className="privacy-note">
        For your privacy and safety, this public page does not display a personal
        phone number or home address. You can contact me by email or through your
        public profiles.
      </p>
    </PageLayout>
  );
}
