export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <div className="cv-action-buttons">
        <a
          className="button button-outline cv-view-button"
          href="/api/cv?view=1"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open CV PDF in a new tab"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>View PDF</span>
        </a>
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
      <p className="cv-print-hint">Open the PDF in your browser or save a copy to your device.</p>
    </div>
  );
}
