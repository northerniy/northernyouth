// next/image loader for Uploadcare CDN URLs.
// Appends Uploadcare resize/quality operations to the existing URL, e.g.
// https://ucarecdn.com/<uuid>/-/format/auto/ -> .../-/format/auto/-/resize/640x/-/quality/smart/
export default function uploadcareLoader({ src, width, quality }) {
  if (!src.startsWith("https://ucarecdn.com/")) return src;
  const base = src.endsWith("/") ? src : `${src}/`;
  const q = quality ? (quality >= 90 ? "best" : quality >= 75 ? "smart" : "normal") : "smart";
  return `${base}-/resize/${width}x/-/quality/${q}/`;
}
