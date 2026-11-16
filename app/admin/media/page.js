import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PageLayout from "../../../components/PageLayout";
import MediaUploader from "../../../components/MediaUploader";
import { ADMIN_COOKIE, isValidAdminSession } from "../../../lib/admin-auth";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Owner Media Tools",
  robots: { index: false, follow: false }
};

export default async function AdminMediaPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!isValidAdminSession(session)) redirect("/admin/login/?next=%2Fadmin%2Fmedia");

  return (
    <PageLayout
      eyebrow="OWNER-ONLY ADMINISTRATION"
      title="Media Upload"
      intro="This private area is available only after owner sign-in. Public visitors can view portfolio media but cannot upload or change it."
    >
      <MediaUploader />
    </PageLayout>
  );
}
