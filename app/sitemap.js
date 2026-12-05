export const dynamic = "force-static";

const siteUrl = "https://rafi-portfolio-blush.vercel.app";
const pages = ["", "about/", "skills/", "projects/", "cv-resume/", "contact/"];

export default function sitemap() {
  return pages.map((page) => ({
    url: new URL(page, siteUrl + "/").toString(),
    changeFrequency: page ? "monthly" : "weekly",
    priority: page ? 0.7 : 1
  }));
}
