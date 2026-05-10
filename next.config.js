/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.escuelajs.co',
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
      },
      {
        protocol: 'https',
        hostname: 'placeimg.com',
      },

      { 
        protocol: 'https',
        hostname: 'i.pravatar.cc'
     },
      {
        protocol: 'https', 
        hostname: 'lh3.googleusercontent.com'
      },
      { protocol: 'https', hostname: 'dummyjson.com' },
      { protocol: 'https', hostname: 'cdn.dummyjson.com' },
    ],
  },
};

module.exports = nextConfig;