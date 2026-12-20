/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All site images are hosted on Uploadcare, which resizes on its CDN.
    // A custom loader means no server-side image optimization is needed,
    // so next/image works the same on Cloudflare, Vercel or any Node host.
    loader: "custom",
    loaderFile: "./src/lib/uploadcare-loader.js",
  },
};

module.exports = nextConfig;
