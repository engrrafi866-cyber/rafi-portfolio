"use client";

export default function PrintCvButton() {
  function downloadVisibleCv() {
    // Print the actual CV page DOM so the saved PDF matches what is shown on screen.
    window.print();
  }

  return (
    <div className="cv-print-control">
      <button
        className="button button-yellow cv-download-button"
        type="button"
        onClick={downloadVisibleCv}
        aria-label="Save this CV as a PDF"
      >
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 19h14" />
        </svg>
        <span>Download PDF</span>
      </button>
      <p className="cv-print-hint">PDF হিসেবে রাখতে Print dialog-এ “Save as PDF” নির্বাচন করুন।</p>
    </div>
  );
}
