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
      intro="Add your photos here. Each image is resized and compressed with high quality so the file stays small while the picture remains clear."
    >
      <GalleryUploader />
    </PageLayout>
  );
}
