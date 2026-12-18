import PageLayout from "../../components/PageLayout";
import SocialLinks from "../../components/SocialLinks";
import WhatsAppIcon from "../../components/WhatsAppIcon";

export const metadata = {
  title: "Contact",
  description: "Contact Rafi Ahammed Ullas by WhatsApp, email, or through his public profiles."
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
        <p>The quickest way to reach me is on WhatsApp. You can also contact me by email; messages sent through this portfolio are not stored here.</p>
        <div className="contact-actions">
          <a className="button button-primary" href="https://wa.me/8801708341448" target="_blank" rel="noopener noreferrer" aria-label="Chat with Rafi on WhatsApp at 01708341448"><WhatsAppIcon /><span>Chat on WhatsApp · 01708341448</span></a>
          <a className="button button-secondary" href="mailto:engrrafi866@gmail.com">Email me</a>
        </div>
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
