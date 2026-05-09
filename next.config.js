/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All images are now served locally from public/images/
    // Remote patterns kept only as fallback for future use
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    // Disable image optimization in dev for faster page loads
    // Remove this line in production for full optimization
    unoptimized: process.env.NODE_ENV === "development",
  },
};

module.exports = nextConfig;
