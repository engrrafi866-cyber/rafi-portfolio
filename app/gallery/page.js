import GalleryUploader from "../../components/GalleryUploader";

export const metadata = {
  title: "Gallery",
  description: "Photo gallery for Rafi Ahammed Ullas."
};

export default function GalleryPage() {
  return (
    <div className="content-wrap gallery-page-only">
      <GalleryUploader />
    </div>
  );
}
