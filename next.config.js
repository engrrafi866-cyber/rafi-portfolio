/** @type {import('next').NextConfig} */
const nextConfig = {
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
