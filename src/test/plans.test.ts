import { describe, expect, it } from "vitest";
import {
  choosePlanLink,
  combos,
  formatPrice,
  planPriceLabel,
  socialPlans,
  websitePlans,
} from "@/lib/site";

const priceOf = (list: { id: string; price: number }[], id: string) =>
  list.find((p) => p.id === id)?.price;

describe("plan prices", () => {
  it("website plans cost ₹5,999, ₹14,999 and ₹24,999", () => {
    expect(priceOf(websitePlans, "static")).toBe(5999);
    expect(priceOf(websitePlans, "ecommerce")).toBe(14999);
    expect(priceOf(websitePlans, "pro")).toBe(24999);
  });

  it("social packs cost ₹3,999 and ₹5,999 per month", () => {
    expect(priceOf(socialPlans, "social-premium")).toBe(3999);
    expect(priceOf(socialPlans, "social-pro")).toBe(5999);
  });

  it("combos cost what the owner listed", () => {
    expect(priceOf(combos, "static-premium")).toBe(9998);
    expect(priceOf(combos, "static-pro")).toBe(11998);
    expect(priceOf(combos, "ecommerce-premium")).toBe(18998);
    expect(priceOf(combos, "ecommerce-pro")).toBe(20998);
    expect(priceOf(combos, "custom-premium")).toBe(28998);
    expect(priceOf(combos, "custom-pro")).toBe(30998);
  });
});

describe("Choose Plan link", () => {
  it("opens WhatsApp on 918820163300 with the plan name and price", () => {
    for (const plan of [...websitePlans, ...socialPlans]) {
      const url = new URL(choosePlanLink(plan.name, planPriceLabel(plan)));
      expect(url.origin + url.pathname).toBe("https://wa.me/918820163300");
      const text = url.searchParams.get("text") ?? "";
      expect(text).toContain(plan.name);
      expect(text).toContain(planPriceLabel(plan));
    }
    const text = new URL(choosePlanLink("Static + Pro Combo", formatPrice(11998))).searchParams.get("text");
    expect(text).toContain("Static + Pro Combo");
    expect(text).toContain("₹11,998");
  });
});
