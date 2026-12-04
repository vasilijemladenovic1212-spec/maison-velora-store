import catalog from "./catalog.json";
export type Product = (typeof catalog)[number];
export const products: Product[] = catalog;
export const money = (value: number) => `${new Intl.NumberFormat("sr-Latn-RS").format(value)} RSD`;
export const noteGroups: Record<string, string[]> = {
  Drvenaste: ["kedar", "drvo", "drvenaste", "sandalovina", "vetiver", "breza", "hrast"],
  Cvetne: ["ruža", "jasmin", "iris", "cvet", "božur", "frezija", "tuberoza", "ylang"],
  Citrusne: ["bergamot", "limun", "citrusi", "pomorandža", "mandarina", "grejp"],
  Vanila: ["vanila"],
  Amber: ["amber", "ambroksan"],
  Mošus: ["mošus", "ambreta"],
  Začinske: ["biber", "cimet", "kardamom", "šafran", "đumbir", "karanfilić", "muškatni"],
  Sveže: ["morske", "so", "nana", "limun"],
  Oud: ["oud"],
  Aromatične: ["lavanda", "žalfija", "ruzmarin", "kleka"],
  Kožne: ["koža"],
  Voćne: ["jabuka", "ananas", "smokva", "breskva", "ribizla", "voć", "voće"],
};
export interface Filters {
  search: string;
  category: string;
  min: number;
  max: number;
  notes: string[];
  family: string;
  sort: string;
}
export const defaultFilters: Filters = {
  search: "",
  category: "Svi",
  min: 0,
  max: 40000,
  notes: [],
  family: "Sve",
  sort: "featured",
};
export function filterProducts<T extends Product>(
  filters: Filters,
  catalog: T[] = products as T[],
) {
  const result = catalog.filter((p) => {
    const text = `${p.name} ${p.brand}`.toLocaleLowerCase("sr-Latn");
    const notes = p.notes.join(" ").toLocaleLowerCase("sr-Latn");
    return (
      text.includes(filters.search.toLocaleLowerCase("sr-Latn")) &&
      (filters.category === "Svi" || p.category === filters.category) &&
      p.price >= filters.min &&
      p.price <= filters.max &&
      (filters.family === "Sve" || p.family === filters.family) &&
      filters.notes.every((group) => (noteGroups[group] ?? []).some((n) => notes.includes(n)))
    );
  });
  return result.sort((a, b) =>
    filters.sort === "price-asc"
      ? a.price - b.price
      : filters.sort === "price-desc"
        ? b.price - a.price
        : filters.sort === "name"
          ? a.name.localeCompare(b.name)
          : filters.sort === "rating"
            ? b.rating - a.rating
            : filters.sort === "newest"
              ? b.id.localeCompare(a.id)
              : 0,
  );
}
export const sizePrice = (p: Product, size: number) =>
  Math.round(p.price * (size === 30 ? 0.55 : size === 50 ? 0.75 : 1));
export interface CartItem {
  productId: string;
  size: number;
  quantity: number;
}
export const cartTotal = (items: CartItem[]) =>
  items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product ? sizePrice(product, item.size) * item.quantity : 0);
  }, 0);
