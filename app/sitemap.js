const siteUrl = "https://rafi-portfolio-blush.vercel.app";

export default function sitemap() {
  const lastModified = new Date();

  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/skills/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/projects/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/cv-resume/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.6, changeFrequency: "monthly" }
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
