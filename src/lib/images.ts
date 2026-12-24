import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/{pieces,projects,gallery}/**/*.{jpg,png}', {
  eager: true,
});

/** Finds an image by its path in src/assets/, e.g. "gallery/03.jpg". */
export function findImage(path: string): ImageMetadata {
  const image = files[`/src/assets/${path}`];
  if (!image) throw new Error(`Missing image: src/assets/${path}`);
  return image.default;
}
