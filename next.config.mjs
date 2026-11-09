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
      { source: "/pricing", destination: "/agents", permanent: true },
      { source: "/get-a-quote", destination: "/agents", permanent: true },
      { source: "/request-a-job", destination: "/agents", permanent: true },
      { source: "/recent-work", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
