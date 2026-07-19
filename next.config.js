/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com", "via.placeholder.com", "api.imeicheck.net"],
  },
  logging: {
    fetches: { fullUrl: false },
  },
};

module.exports = nextConfig;
