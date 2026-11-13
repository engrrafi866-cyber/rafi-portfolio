import PageLayout from "../../components/PageLayout";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="GET IN TOUCH"
      title="Contact"
      intro="Thanks for visiting my website. If you’d like to connect about technology, learning, creative work, or collaboration, this page is where contact information will be shared."
    >
      <section className="info-card contact-card">
        <p className="card-label">CONTACT INFORMATION</p>
        <h2>Let’s connect</h2>
        <p>For privacy, direct contact details and personal profile links are not published on this version of the site.</p>
        <p className="muted-copy">This section can be updated later with an appropriate professional contact method.</p>
      </section>
      <p className="privacy-note">This public page does not display a personal phone number or home address.</p>
    </PageLayout>
  );
}
