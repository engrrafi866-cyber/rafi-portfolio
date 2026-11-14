"use client";

export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <a
        className="button button-yellow"
        href="/cv-2k26.pdf"
        download="Rafi-Ahammed-Ullas-CV-2K26.pdf"
        type="application/pdf"
        aria-label="Download CV as a PDF"
      >
        Download PDF
      </a>
    </div>
  );
}
