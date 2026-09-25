/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/request-a-job", destination: "/get-a-quote", permanent: true },
    ]
  },
}

export default nextConfig
