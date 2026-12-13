
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/blog",
          destination: "https://sellercircleblog.superblog.click/",
        },
        {
          source: "/blog/:slug*",
          destination: "https://sellercircleblog.superblog.click/:slug*",
        },
      ],
    };
  },
};

export default nextConfig;
