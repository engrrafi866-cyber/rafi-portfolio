import PageLayout from "../../../components/PageLayout";
import MediaUploader from "../../../components/MediaUploader";

export const metadata = {
  title: "Media Upload",
  robots: { index: false, follow: false }
};

export default function AdminMediaPage() {
  return (
    <PageLayout
      eyebrow="ADMINISTRATION"
      title="Media Upload"
      intro="Upload images for your portfolio. The server optimizes each image before storing it."
    >
      <MediaUploader />
    </PageLayout>
  );
}
