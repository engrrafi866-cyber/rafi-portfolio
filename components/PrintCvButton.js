"use client";

export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <a
        className="button button-yellow cv-download-button"
        href="/cv-2k26.pdf"
        download="Rafi-Ahammed-Ullas-CV-2K26.pdf"
        aria-label="Download CV as a PDF"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 19h14" />
        </svg>
        <span>Download PDF</span>
      </a>
    </div>
  );
}
