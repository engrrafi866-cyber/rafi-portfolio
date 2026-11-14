"use client";

export default function PrintCvButton() {
  return (
    <div className="cv-print-control">
      <button
        className="button button-yellow"
        type="button"
        onClick={() => window.print()}
        aria-label="Print CV or save it as a PDF"
      >
        Print / Download PDF
      </button>
      <p className="cv-print-note">
        To download, choose “Save as PDF” in your browser’s print destination.
      </p>
    </div>
  );
}
