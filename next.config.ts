import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
  // Redireciona o domínio sem "www" para o oficial
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "cyanjaguariuna.com.br" }],
        destination: "https://www.cyanjaguariuna.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
