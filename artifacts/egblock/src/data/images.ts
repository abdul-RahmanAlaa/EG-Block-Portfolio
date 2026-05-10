const BASE = "https://images.unsplash.com";

function u(id: string, w = 800, h = 600) {
  return `${BASE}/photo-${id}?w=${w}&h=${h}&auto=format&fit=crop&q=80`;
}

export const categoryImages: Record<string, string> = {
  "hollow-blocks": u("1504307651254-35680f356dfd"),
  "solid-bricks":  u("1518531933037-91b2f5f229cc"),
  "interlock":     u("1558618666-fcd25c85cd64"),
  "curbstones":    u("1590649800891-f40b2c33c3cd"),
};

export const productImages: Record<string, string> = {
  "hb-10x20x40": u("1504307651254-35680f356dfd"),
  "hb-12x20x40": u("1504307651254-35680f356dfd"),
  "hb-20x20x40": u("1504307651254-35680f356dfd"),
  "hb-25x20x40": u("1504307651254-35680f356dfd"),
  "sb-6x10x20":  u("1518531933037-91b2f5f229cc"),
  "sb-6x12x25":  u("1518531933037-91b2f5f229cc"),
  "il-rect-6":   u("1558618666-fcd25c85cd64"),
  "il-hex-6":    u("1558618666-fcd25c85cd64"),
  "il-ishape-6": u("1558618666-fcd25c85cd64"),
  "cs-medium-50":  u("1590649800891-f40b2c33c3cd"),
  "cs-medium-100": u("1590649800891-f40b2c33c3cd"),
  "cs-garden-8":   u("1590649800891-f40b2c33c3cd"),
};

export const heroImage = u("1581094794329-c8112a89af12", 1920, 1080);
export const aboutImage = u("1581092918056-0c4c3debb63b", 1200, 800);
