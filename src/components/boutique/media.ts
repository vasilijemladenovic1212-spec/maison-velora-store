import hero from "@/assets/hero.webp.asset.json";
import men from "@/assets/men.webp.asset.json";
import women from "@/assets/women.webp.asset.json";
import unisex from "@/assets/unisex.webp.asset.json";
export const images = { hero: hero.url, men: men.url, women: women.url, unisex: unisex.url };
const assets = import.meta.glob<{ default: { url: string } }>("/src/assets/p*.jpg.asset.json", {
  eager: true,
});
export const productImage = (id: string) =>
  assets[`/src/assets/${id}-verified.jpg.asset.json`]?.default.url ??
  assets[`/src/assets/${id}.jpg.asset.json`]?.default.url;
