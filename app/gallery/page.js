import PageLayout from "../../components/PageLayout";
import GalleryUploader from "../../components/GalleryUploader";

export const metadata = {
  title: "Gallery",
  description: "A responsive photo gallery for Rafi Ahammed Ullas."
};

export default function GalleryPage() {
  return (
    <PageLayout
      eyebrow="Gallery"
      title="Photo gallery"
      intro="This owner-managed gallery shows selected photos. Public visitors cannot upload files; new photos are added securely by the site owner through the project repository."
    >
      <GalleryUploader />
    </PageLayout>
  );
}
