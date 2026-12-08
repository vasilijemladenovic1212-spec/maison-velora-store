export const images = {
  hero: "/velora-hero.webp",
  men: "/velora-men.webp",
  women: "/velora-women.webp",
  unisex: "/velora-unisex.webp",
};

const assets = import.meta.glob<{ default: { url: string } }>("/src/assets/p*.jpg.asset.json", {
  eager: true,
});
export const productImage = (id: string) =>
  assets[`/src/assets/${id}-verified.jpg.asset.json`]?.default.url ??
  assets[`/src/assets/${id}.jpg.asset.json`]?.default.url;
