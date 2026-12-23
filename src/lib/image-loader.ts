// Custom next/image loader. Photos are pre-generated in three sizes:
//   name.w640.webp, name.w1200.webp and name.webp (up to 2400 px).
// We pick the smallest file that is at least as wide as the requested width,
// so the site needs no server-side image optimisation.

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.endsWith(".webp") || !src.startsWith("/images/")) return src;
  const base = src.slice(0, -".webp".length);
  if (width <= 640) return `${base}.w640.webp`;
  if (width <= 1200) return `${base}.w1200.webp`;
  return src;
}
