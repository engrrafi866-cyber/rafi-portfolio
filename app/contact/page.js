import PageLayout from "../../components/PageLayout";
import SocialLinks from "../../components/SocialLinks";

export const metadata = {
  title: "Contact",
  description: "Find the public professional profiles of Rafi Ahammed Ullas."
};

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="GET IN TOUCH"
      title="Professional profiles"
      intro="Thanks for visiting my website. You can find my public professional and social profiles through the links below."
    >
      <section className="prose-section">
        <div className="info-card contact-card">
          <p className="card-label">SOCIAL PROFILES</p>
          <h2>Find me online</h2>
          <p>Choose a public profile to connect or explore my work.</p>
          <SocialLinks className="contact-socials" />
        </div>
      </section>
      <p className="privacy-note">
        For privacy, this website does not display a personal phone number or email address.
      </p>
    </PageLayout>
  );
}
