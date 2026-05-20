const BASE = "/images/products";
const UNSPLASH = "https://images.unsplash.com";

function u(id: string, w = 800, h = 600) {
  return `${UNSPLASH}/photo-${id}?w=${w}&h=${h}&auto=format&fit=crop&q=80`;
}

export const categoryImages: Record<string, string> = {
  "hollow-blocks": `${BASE}/hb-10x20x40.png`,
  "solid-bricks": `${BASE}/sb-6x10x20.png`,
  interlock: `${BASE}/il-rect-6.png`,
  curbstones: `${BASE}/cs-medium-50.png`,
};

export const productImages: Record<string, string> = {
  "hb-10x20x40": `${BASE}/hb-10x20x40.png`,
  "hb-12x20x40": `${BASE}/hb-12x20x40.png`,
  "hb-20x20x40": `${BASE}/hb-20x20x40.png`,
  "hb-25x20x40": `${BASE}/hb-25x20x40.png`,
  "sb-6x10x20": `${BASE}/sb-6x10x20.png`,
  "sb-6x12x25": `${BASE}/sb-6x12x25.png`,
  "il-rect-6": `${BASE}/il-rect-6.png`,
  "il-hex-6": `${BASE}/il-hex-6.png`,
  "il-ishape-6": `${BASE}/il-ishape-6.png`,
  "cs-medium-50": `${BASE}/cs-medium-50.png`,
  "cs-medium-100": `${BASE}/cs-medium-100.png`,
  "cs-garden-8": `${BASE}/cs-garden-8.png`,
};

export const heroImage = u("1581094794329-c8112a89af12", 1920, 1080);
export const aboutImage = u("1581092918056-0c4c3debb63b", 1200, 800);
