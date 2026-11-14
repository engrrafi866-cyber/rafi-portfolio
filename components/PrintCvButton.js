"use client";

export default function PrintCvButton() {
  return (
    <button className="button button-yellow" type="button" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
