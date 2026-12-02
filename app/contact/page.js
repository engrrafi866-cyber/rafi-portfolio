import PageLayout from "../../components/PageLayout";
import SocialLinks from "../../components/SocialLinks";

export const metadata = {
  title: "Contact",
  description: "Contact Rafi Ahammed Ullas by email or through his public profiles."
};

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="Get in touch"
      title="Let’s connect"
      intro="For professional enquiries, creative work, or a friendly connection, choose a contact option below."
    >
      <section className="info-card contact-card">
        <p className="card-label">Email contact</p>
        <h2>Send me a message</h2>
        <p>The quickest way to reach me is by email. This link opens your email app; messages are not stored on this website.</p>
        <a className="button button-primary" href="mailto:engrrafi866@gmail.com">engrrafi866@gmail.com</a>
      </section>

      <section className="info-card">
        <p className="card-label">Social profiles</p>
        <h2>Find me online</h2>
        <p>Visit my public profiles to connect or explore my work.</p>
        <SocialLinks className="contact-socials" />
      </section>

      <p className="privacy-note">This portfolio does not collect or store contact-form messages.</p>
    </PageLayout>
  );
}
