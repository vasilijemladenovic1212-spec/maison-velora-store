import { describe, expect, it } from "vitest";
import { products, filterProducts, defaultFilters, cartTotal, sizePrice } from "./catalog";
describe("Supplied perfume catalog", () => {
  it("contains exactly 45 entries with 15 in each supplied category", () => {
    expect(products).toHaveLength(45);
    for (const category of ["Muški", "Ženski", "Unisex"])
      expect(products.filter((p) => p.category === category)).toHaveLength(15);
    expect(new Set(products.map((p) => p.id)).size).toBe(45);
  });
  it("preserves the supplied names, prices and duplicated Oud Wood categories", () => {
    expect(products.find((p) => p.name === "Sauvage EDT")?.price).toBe(12990);
    expect(products.find((p) => p.name === "Aventus")?.price).toBe(39990);
    expect(products.filter((p) => p.name === "Oud Wood").map((p) => [p.category, p.price])).toEqual(
      [
        ["Muški", 29990],
        ["Unisex", 29990],
      ],
    );
    expect(products.find((p) => p.name === "Intense Café")?.notes).toEqual([
      "Ruža",
      "kafa",
      "vanila",
      "mošus",
    ]);
  });
  it("combines search, category, price, note and family filters", () => {
    const result = filterProducts({
      ...defaultFilters,
      search: "Tom Ford",
      category: "Unisex",
      max: 30000,
      min: 29000,
      notes: ["Oud"],
      family: "Drvenasti",
    });
    expect(result.map((p) => p.id)).toEqual(["p33"]);
    expect(
      filterProducts({ ...defaultFilters, search: "Dior", category: "Muški", max: 12000 }),
    ).toEqual([]);
  });
  it("supports ascending and descending prices, names and ratings", () => {
    const asc = filterProducts({ ...defaultFilters, sort: "price-asc" });
    expect(asc[0]?.name).toBe("Explorer");
    const desc = filterProducts({ ...defaultFilters, sort: "price-desc" });
    expect(desc[0]?.name).toBe("Aventus");
    const names = filterProducts({ ...defaultFilters, sort: "name" });
    expect(names[0]?.name).toBe("1 Million EDT");
    const ratings = filterProducts({ ...defaultFilters, sort: "rating" });
    expect(ratings[0]?.rating).toBe(4.9);
  });
  it("calculates quantity totals and selected bottle sizes", () => {
    const p = products.find((p) => p.id === "p01");
    if (!p) throw new Error("Missing Sauvage");
    expect(sizePrice(p, 100)).toBe(12990);
    expect(sizePrice(p, 50)).toBe(9743);
    expect(sizePrice(p, 30)).toBe(7145);
    expect(
      cartTotal([
        { productId: "p01", size: 100, quantity: 2 },
        { productId: "p11", size: 100, quantity: 1 },
      ]),
    ).toBe(65970);
  });
});
