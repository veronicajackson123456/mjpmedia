// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    eslint: {
      // This will ignore ESLint errors during build
      ignoreDuringBuilds: true,
    },
  };
  
  export default nextConfig;