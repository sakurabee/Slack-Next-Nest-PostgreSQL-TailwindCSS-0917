import type { NextConfig } from "next";

const backendHost = process.env.NEXT_PUBLIC_API_URL
  ? new URL(process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, "")).hostname
  : "192.168.137.118";

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ['192.168.137.118'],
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: backendHost,
        port: "5000",
        pathname: "/image/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/image/**",
      },
      // pravatar fallback avatars used in WorkspaceItem
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
    // Also allow unoptimized for any remaining external URLs
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/auth',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
