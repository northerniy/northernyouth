/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site into out/ for Cloudflare Pages.
  // The only server code is the form handler in functions/api/contact.js,
  // which Cloudflare Pages runs as a Pages Function.
  output: "export",
  images: {
    // All site images are hosted on Uploadcare, which resizes on its CDN,
    // so no server-side image optimization is needed.
    loader: "custom",
    loaderFile: "./src/lib/uploadcare-loader.js",
  },
};

module.exports = nextConfig;
