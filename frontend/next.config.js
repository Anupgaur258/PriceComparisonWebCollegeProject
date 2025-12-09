/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'images-na.ssl-images-amazon.com',
      'rukminim2.flixcart.com',
      'images.meesho.com',
      'via.placeholder.com',
      'm.media-amazon.com',
      'img.etimg.com',
      'staticimg.amarujala.com',
      'cdn.shopify.com',
    ],
    formats: ['image/avif', 'image/webp'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig