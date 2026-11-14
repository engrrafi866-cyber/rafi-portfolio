const cvUrl = "https://rafi984.wordpress.com/wp-content/uploads/2026/11/cv-2k26.pdf";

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
        <a className="button button-yellow" href={cvUrl} download="CV-2K26.pdf">
          Download CV (PDF)
        </a>
      </div>

      <div
        className="cv-pdf-viewer"
        style={{
          width: "100%",
          maxWidth: "900px",
          height: "min(52vh, 460px)",
          minHeight: "340px",
          margin: "0 auto",
          overflow: "hidden",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,.16)",
          background: "#f4f4f4"
        }}
      >
        <iframe
          src={cvUrl + "#view=FitH&toolbar=0&navpanes=0"}
          title="Rafi Ahammed Ullas — CV 2K26 PDF preview"
          loading="lazy"
          style={{ display: "block", width: "100%", height: "100%", border: 0 }}
        />
      </div>
      <p style={{ maxWidth: "900px", margin: "12px auto 0", opacity: .75, fontSize: ".9rem" }}>
        CV-এর প্রিভিউ এই পেজেই দেখা যাবে। পুরো PDF প্রয়োজন হলে Download CV (PDF) চাপুন।
      </p>
    </section>
  );
}
