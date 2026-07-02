/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.getmorph.com" },
      { protocol: "https", hostname: "cdn.openart.ai" },
    ],
  },
};

export default nextConfig;
