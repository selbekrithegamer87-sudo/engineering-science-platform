/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Image optimization
  images: {
    unoptimized: true,
  },
  // API route configuration
  api: {
    responseLimit: '8mb',
  },
};

module.exports = nextConfig;
