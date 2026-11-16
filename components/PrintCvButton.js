export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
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
        <span>Download CV (PDF)</span>
      </a>
      <p className="cv-print-hint">Your CV PDF will download directly.</p>
    </div>
  );
}
