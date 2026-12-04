import { describe, it, expect } from "vitest";
import { ORDER_PAYMENT_METHOD, OWNER_ORDER_EMAIL } from "./order-policy";
import { formatCheckoutUrl } from "./storefront";
describe("Order policy", () => {
  it("uses payment on delivery", () => expect(ORDER_PAYMENT_METHOD).toBe("cash_on_delivery"));
  it("preserves the exact owner recipient", () =>
    expect(OWNER_ORDER_EMAIL).toBe("vasilije.mladneovic1212@gmail.com"));
  it("preserves the API checkout URL while enabling the online store channel", () => {
    const url = new URL(
      formatCheckoutUrl("https://example.myshopify.com/checkouts/cn/real-token?key=secret"),
    );
    expect(url.pathname).toBe("/checkouts/cn/real-token");
    expect(url.searchParams.get("channel")).toBe("online_store");
    expect(url.searchParams.get("key")).toBe("secret");
  });
});
