"use client";

export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <button
        className="button button-yellow cv-download-button"
        type="button"
        onClick={() => window.print()}
        aria-label="Print or save the CV as a PDF"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 8V3h10v5" />
          <path d="M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <path d="M7 14h10v7H7z" />
        </svg>
        <span>Print / Save as PDF</span>
      </button>
      <p className="cv-print-hint">Choose “Save as PDF” in your browser’s print options.</p>
    </div>
  );
}
