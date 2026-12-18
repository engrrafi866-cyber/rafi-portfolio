import Link from "next/link";
import PageLayout from "../components/PageLayout";

export const metadata = {
  title: "Page not found",
  description: "The page you requested could not be found. Return to Rafi Ahammed Ullas’s portfolio."
};

export default function NotFoundPage() {
  return (
    <PageLayout
      eyebrow="404 · Page not found"
      title="This page isn’t here."
      intro="The link may be out of date, or the address may have been typed incorrectly. You can return to the portfolio or get in touch."
    >
      <div className="not-found-actions">
        <Link className="button button-primary" href="/">Back to home</Link>
        <Link className="button button-secondary" href="/contact/">Contact</Link>
      </div>
    </PageLayout>
  );
}
