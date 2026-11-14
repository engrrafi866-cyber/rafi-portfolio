/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  experimental: {
    sri: {
      algorithm: "sha256"
    }
  },
  images: {
    unoptimized: true
  }
};

module.exports = nextConfig;
