/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    fetchCache: "force-no-store",
  },
};

export default nextConfig;
