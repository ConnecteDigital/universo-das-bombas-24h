import type { ImageMetadata } from 'astro';

// Fotos reais de produtos e serviços (src/assets/fotos/<slug>.jpg), geradas por scripts/fotos.mjs
// a partir dos originais em fotos/<slug>/.
const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export function fotoDe(slug: string, alt: string): Foto | undefined {
  const mod = arquivos[`../assets/fotos/${slug}.jpg`];
  return mod ? { src: mod.default, alt } : undefined;
}
