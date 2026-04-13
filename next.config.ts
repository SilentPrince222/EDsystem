import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
    styledComponents: false,
    emotion: false,
    reactRemoveProperties: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
    treeShaking: true,
    serverMinification: true,
    clientRouterFilter: true,
  },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 31536000,
  },
  output: 'standalone'
};

export default nextConfig;
