const isDev = process.env.NODE_ENV !== "production"

/**
 * Security headers on every response (8 Dec 2026).
 * The policy allows only this site plus Web3Forms (the lead forms post there from the browser).
 * 'unsafe-inline' stays for scripts and styles: Next.js writes inline scripts and the animations set inline styles,
 * and a nonce would make every page render per request. Development also needs 'unsafe-eval' for fast refresh.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  `connect-src 'self' https://api.web3forms.com${isDev ? " ws: wss:" : ""}`,
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }]
  },
  // Vercel resizes each photo to the screen it's shown on, as AVIF or WebP, at quality 90 (looks the same as the originals).
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [90],
    minimumCacheTTL: 2678400,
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
