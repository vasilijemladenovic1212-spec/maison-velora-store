export const ORDER_PAYMENT_METHOD = "cash_on_delivery" as const;
export const OWNER_ORDER_EMAIL = "vasilije.mladneovic1212@gmail.com";
export const REQUIRED_ORDER_DETAILS = [
  "ime i prezime",
  "telefon",
  "imejl",
  "ulica i broj",
  "grad",
  "poštanski broj",
  "parfem",
  "zapremina",
  "količina",
  "ukupan iznos",
] as const;
export const CASH_ON_DELIVERY_ATTRIBUTE = {
  key: "Željeni način plaćanja",
  value: "Plaćanje pouzećem",
};
