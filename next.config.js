/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGitHubPages ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : undefined;

const nextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
