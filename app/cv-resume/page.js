const cvUrl = "https://rafi984.wordpress.com/wp-content/uploads/2026/11/cv-2k26.pdf";
const previewUrl = "/cv-2k26.pdf#toolbar=0&navpanes=0&view=FitH";

export const metadata = {
  title: "CV / Resume — Rafi Ahammed Ullas",
  description: "View or download the original CV of Rafi Ahammed Ullas."
};

export default function CvResumePage() {
  return (
    <section className="content-wrap cv-pdf-page">
      <div className="section-heading">
        <p className="eyebrow">CURRICULUM VITAE</p>
        <h1>CV / Resume</h1>
        <p>Rafi Ahammed Ullas — CV 2K26</p>
      </div>

      <div className="cv-pdf-actions" style={{ display: "flex", flexWrap: "wrap", gap: "12px", margin: "20px 0 16px" }}>
        <a className="button button-yellow" href="/cv-2k26.pdf" download="CV-2K26.pdf">
          Download CV (PDF)
        </a>
        <a className="button button-outline" href={cvUrl} target="_blank" rel="noreferrer">
          Open Original PDF
        </a>
      </div>

      <div
        className="cv-pdf-viewer"
        style={{
          width: "100%",
          maxWidth: "900px",
          height: "min(72vh, 780px)",
          minHeight: "520px",
          margin: "0 auto",
          overflow: "hidden",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,.16)",
          background: "#f4f4f4"
        }}
      >
        <iframe
          src={previewUrl}
          title="Rafi Ahammed Ullas — CV 2K26 PDF preview"
          loading="eager"
          style={{ display: "block", width: "100%", height: "100%", border: 0 }}
          allow="fullscreen"
        />
      </div>
      <p style={{ maxWidth: "900px", margin: "12px auto 0", opacity: .75, fontSize: ".9rem" }}>
        CV-এর সম্পূর্ণ PDF এই পেজের মধ্যেই দেখা যাবে। ডাউনলোড করতে Download CV (PDF) চাপুন।
      </p>
    </section>
  );
}
