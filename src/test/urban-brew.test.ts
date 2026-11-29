import { describe, expect, it } from "vitest";
import { MENU_CATEGORIES, MENU_ITEMS, formatINR } from "@/data/menu";
import { CAFE_INFO } from "@/data/cafe";
import { calculateEstimatedTotal } from "@/routes/order";

describe("THE URBAN BREW specification checks", () => {
  it("contains exactly 21 menu items with unique images across all 5 categories", () => {
    expect(MENU_ITEMS).toHaveLength(21);
    expect(MENU_CATEGORIES).toEqual([
      "Hot Coffee",
      "Cold Beverages",
      "Tea",
      "Snacks",
      "Desserts",
    ]);

    const uniqueImages = new Set(MENU_ITEMS.map((item) => item.image));
    expect(uniqueImages.size).toBe(21);
  });

  it("matches all 21 specified prices in Indian Rupees", () => {
    const expectedPrices: Record<string, number> = {
      Espresso: 99,
      Americano: 129,
      Cappuccino: 159,
      "Café Latte": 169,
      Mocha: 189,
      "Iced Americano": 149,
      "Iced Latte": 179,
      "Cold Coffee": 189,
      "Caramel Frappé": 219,
      "Masala Chai": 89,
      "Green Tea": 99,
      "Iced Lemon Tea": 129,
      "Veg Grilled Sandwich": 169,
      "Paneer Tikka Sandwich": 199,
      "Classic Veg Burger": 189,
      "Peri Peri Fries": 139,
      "Garlic Bread": 149,
      "Chocolate Brownie": 149,
      "Blueberry Cheesecake": 229,
      "Chocolate Waffle": 199,
      "Tiramisu Cup": 219,
    };

    for (const item of MENU_ITEMS) {
      expect(item.price).toBe(expectedPrices[item.name]);
    }
  });

  it("preserves exact fictional contact details", () => {
    expect(CAFE_INFO.email).toBe("info@theurbanbrew.example");
    expect(CAFE_INFO.phone).toBe("+91 00000 00000");
    expect(CAFE_INFO.instagram).toBe("@theurbanbrew_dehradun");
    expect(CAFE_INFO.hours).toBe("Monday to Sunday, 9:00 AM – 10:00 PM");
  });

  it("calculates order enquiry estimated totals accurately", () => {
    expect(calculateEstimatedTotal(159, 3)).toBe(477);
    expect(calculateEstimatedTotal(229, 2)).toBe(458);
    expect(calculateEstimatedTotal(99, 0)).toBe(0);
    expect(formatINR(477)).toBe("₹477");
  });
});