import { MENU_ITEMS } from "@/data/menu";

export const ESTIMATE_TAX_RATE = 0.05;
export interface OrderLine { itemId: string; quantity: number }

export function calculateEstimatedTotal(unitPrice: number, quantity: number): number {
  return unitPrice * (Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 0);
}

export function calculateOrderEstimate(lines: OrderLine[]) {
  const subtotal = Math.round(lines.reduce((sum, line) => {
    const item = MENU_ITEMS.find((product) => product.id === line.itemId);
    return sum + (item ? calculateEstimatedTotal(item.price, line.quantity) : 0);
  }, 0) * 100) / 100;
  const tax = Math.round(subtotal * ESTIMATE_TAX_RATE * 100) / 100;
  const otherCharges = 0;
  return { subtotal, tax, otherCharges, total: Math.round((subtotal + tax + otherCharges) * 100) / 100 };
}