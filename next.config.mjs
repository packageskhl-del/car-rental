/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Pin the project root (a package-lock.json exists higher up in the user folder).
  turbopack: { root: import.meta.dirname },
  // Optional: limit build workers on low-memory machines, e.g. NEXT_BUILD_CPUS=1 npm run build
  ...(process.env.NEXT_BUILD_CPUS ? { experimental: { cpus: Number(process.env.NEXT_BUILD_CPUS) } } : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
    deviceSizes: [375, 430, 640, 768, 1024, 1280, 1440, 1920],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
