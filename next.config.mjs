/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/visualizadordechamadas',
        destination: '/visualizadordechamadas/',
      },
      {
        source: '/gerenciadordechamadas',
        destination: '/gerenciadordechamadas/',
      },
    ]
  },
}

export default nextConfig
