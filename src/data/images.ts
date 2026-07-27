const BASE = "/images/products";
const UNSPLASH = "https://images.unsplash.com";

function u(id: string, w = 800, h = 600) {
  return `${UNSPLASH}/photo-${id}?w=${w}&h=${h}&auto=format&fit=crop&q=80`;
}

export const categoryImages: Record<string, string> = {
  "hollow-blocks": `${BASE}/block-10x20x40.jpg`,
  "solid-bricks": `${BASE}/solid-6x10x20.jpg`,
  interlock: `${BASE}/interlock-rectangular-6x10x20-8x10x20.jpg`,
  curbstones: `${BASE}/Medium Curbstone.webp`,
};

export const productImages: Record<string, string> = {
  "hb-10x20x40": `${BASE}/block-10x20x40.jpg`,
  "hb-12x20x40": `${BASE}/block-12x20x40.jpg`,
  "hb-20x20x40": `${BASE}/block-20x20x40.jpg`,
  "hb-25x20x40": `${BASE}/block-25x20x40.jpg`,
  "sb-6x10x20": `${BASE}/solid-6x10x20.jpg`,
  "sb-6x12x25": `${BASE}/solid-6x12x25.jpg`,
  "il-rect-6": `${BASE}/interlock-rectangular-6x10x20-8x10x20.jpg`,
  "il-hex-6": `${BASE}/interlock-hexagonal-6x20x23-8x20x23.jpg`,
  "il-ishape-6": `${BASE}/interlock-i-shape-6x16-5x20-8x16-5x20.jpg`,
  "cs-medium-50": `${BASE}/Medium Curbstone.webp`,
  "cs-medium-100": `${BASE}/Barrier Curbstone.webp`,
  "cs-garden-8": `${BASE}/Garden Curbstone.webp`,
};

export const heroImage = u("1581094794329-c8112a89af12", 1920, 1080);
export const aboutImage = u("1581092918056-0c4c3debb63b", 1200, 800);
