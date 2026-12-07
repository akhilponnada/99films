/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static site -> served by a Cloudflare Worker (assets only)
  trailingSlash: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig