import PageLayout from "../../components/PageLayout";
import SocialLinks from "../../components/SocialLinks";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="GET IN TOUCH"
      title="Let’s connect"
      intro="Thanks for visiting my website. For professional enquiries, creative work, or a friendly connection, choose one of the links below."
    >
      <section className="prose-section">
        <div className="info-card contact-card">
          <p className="card-label">CONTACT & SOCIAL PROFILES</p>
          <h2>Find me online</h2>
          <p>
            You can reach me by email or visit my public social profiles.
            Select a button to open the relevant page.
          </p>
          <SocialLinks className="contact-socials" />
        </div>
      </section>
      <p className="privacy-note">
        For privacy, this public page shares only the contact channels listed above.
      </p>
    </PageLayout>
  );
}
