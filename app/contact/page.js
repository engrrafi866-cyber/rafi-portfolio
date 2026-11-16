import PageLayout from "../../components/PageLayout";
import SocialLinks from "../../components/SocialLinks";
import ContactMessageForm from "../../components/ContactMessageForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="GET IN TOUCH"
      title="Let’s connect"
      intro="Thanks for visiting my website. For professional enquiries, creative work, or a friendly connection, choose a contact option below."
    >
      <section className="prose-section">
        <div className="info-card contact-card">
          <p className="card-label">EMAIL CONTACT</p>
          <h2>Send me a message</h2>
          <p>
            The quickest way to reach me is by email. You can write a message
            below or open your email app directly.
          </p>
          <a
            className="button button-yellow contact-email-cta"
            href="mailto:engrrafi866@gmail.com"
          >
            Email Me
          </a>
          <p className="contact-email-address">
            <a href="mailto:engrrafi866@gmail.com">engrrafi866@gmail.com</a>
          </p>
          <ContactMessageForm />
        </div>
      </section>

      <section className="prose-section">
        <div className="info-card contact-card">
          <p className="card-label">SOCIAL PROFILES</p>
          <h2>Find me online</h2>
          <p>
            You can also visit my public social profiles using the links below.
          </p>
          <SocialLinks className="contact-socials" />
        </div>
      </section>

      <p className="privacy-note">
        For privacy, this website does not display a personal phone number.
        Messages submitted through this form are sent securely to the portfolio owner by email. Do not include passwords or other sensitive information.
        Please do not include passwords or other sensitive information in a message.
      </p>
    </PageLayout>
  );
}
