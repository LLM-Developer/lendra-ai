/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove export mode for Vercel deployment
  images: {
    unoptimized: true
  }
};

export default nextConfig;
