"use client";

export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <button
        className="button button-secondary cv-download-button"
        type="button"
        onClick={() => window.print()}
        aria-label="Print or save CV as PDF"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9V3h12v6" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <path d="M6 14h12v7H6z" />
        </svg>
        <span>Print / save as PDF</span>
      </button>
      <p className="cv-print-hint">Use your browser’s print dialog to print or save a PDF copy.</p>
    </div>
  );
}
