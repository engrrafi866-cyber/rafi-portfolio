export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <div className="cv-action-buttons">
        <a
          className="button button-yellow cv-download-button"
          href="/api/cv"
          aria-label="Download CV as PDF"
          download="Rafi-Ahammed-Ullas-CV.pdf"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 20h14" />
          </svg>
          <span>Download PDF</span>
        </a>
      </div>
      <p className="cv-print-hint">Download a copy of my CV as a PDF.</p>
    </div>
  );
}
