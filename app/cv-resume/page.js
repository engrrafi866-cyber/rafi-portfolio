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

      <div className="cv-pdf-actions" style={{ display: "flex", flexWrap: "wrap", gap: "12px", margin: "24px 0" }}>
        <a className="button button-yellow" href={cvUrl} download="CV-2K26.pdf">
          Download CV (PDF)
        </a>
        <a className="button button-outline" href={cvUrl} target="_blank" rel="noreferrer">
          Open PDF in New Tab
        </a>
      </div>

      <div className="cv-pdf-viewer" style={{ width: "100%", height: "min(82vh, 1050px)", minHeight: "560px", overflow: "hidden", borderRadius: "16px", border: "1px solid rgba(255,255,255,.16)", background: "#f4f4f4" }}>
        <iframe
          src={cvUrl + "#view=FitH"}
          title="Rafi Ahammed Ullas — CV 2K26 PDF"
          style={{ display: "block", width: "100%", height: "100%", border: 0 }}
        />
      </div>
      <p style={{ marginTop: "16px", opacity: .75 }}>
        PDF preview may depend on your browser. If it does not appear, use the download or open button above.
      </p>
    </section>
  );
}
