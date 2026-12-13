/** @type {import('next').NextConfig} */
const nextConfig = {
  // no Next.js dev badge in the corner during `npm run dev`
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // responsive srcsets for the macro photography; sources in public/images are pre-compressed WebP
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
  },
}

export default nextConfig
