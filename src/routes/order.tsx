import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { MENU_CATEGORIES, MENU_ITEMS, formatINR, type MenuCategory } from "@/data/menu";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Enquiry | THE URBAN BREW — Dehradun" },
      {
        name: "description",
        content:
          "Demonstration order enquiry calculator for THE URBAN BREW. Select any of our 21 menu items, set quantity, and view the live estimated total in INR.",
      },
      { property: "og:title", content: "Order Enquiry | THE URBAN BREW" },
      {
        property: "og:description",
        content:
          "Interactive demonstration order enquiry form with live INR total calculation for THE URBAN BREW.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderEnquiryPage,
});

const orderSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  phone: z.string().trim().max(25, "Phone number is too long.").optional(),
  quantity: z.number().int("Quantity must be a whole number.").min(1, "Minimum quantity is 1.").max(50, "Maximum quantity is 50."),
  instructions: z.string().trim().max(500, "Instructions are too long.").optional(),
});

type OrderErrors = Partial<Record<"name" | "email" | "phone" | "quantity" | "instructions", string>>;

export function calculateEstimatedTotal(unitPrice: number, quantity: number): number {
  const safeQty = Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 0;
  return unitPrice * safeQty;
}

function OrderEnquiryPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<MenuCategory>("Hot Coffee");
  const categoryItems = MENU_ITEMS.filter((item) => item.category === category);
  const [selectedItemId, setSelectedItemId] = useState<string>(MENU_ITEMS[0]?.id ?? "espresso");
  const [quantityInput, setQuantityInput] = useState("1");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<OrderErrors>({});
  const [confirmation, setConfirmation] = useState<{
    name: string;
    itemName: string;
    quantity: number;
    total: number;
  } | null>(null);

  const selectedItem =
    categoryItems.find((item) => item.id === selectedItemId) ?? categoryItems[0] ?? MENU_ITEMS[0];

  const parsedQty = Number.parseInt(quantityInput, 10);
  const displayQty = Number.isNaN(parsedQty) || parsedQty < 1 ? 0 : parsedQty;
  const estimatedTotal = selectedItem ? calculateEstimatedTotal(selectedItem.price, displayQty) : 0;

  function handleCategoryChange(nextCategory: MenuCategory) {
    setCategory(nextCategory);
    const firstInCategory = MENU_ITEMS.find((item) => item.category === nextCategory);
    if (firstInCategory) {
      setSelectedItemId(firstInCategory.id);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const qtyNum = Number(quantityInput);
    const parsed = orderSchema.safeParse({
      name,
      email,
      phone,
      quantity: qtyNum,
      instructions,
    });

    if (!parsed.success || !selectedItem) {
      const nextErrors: OrderErrors = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const field = issue.path[0] as keyof OrderErrors | undefined;
          if (field && !nextErrors[field]) {
            nextErrors[field] = issue.message;
          }
        }
      }
      setErrors(nextErrors);
      setConfirmation(null);
      return;
    }

    setErrors({});
    setConfirmation({
      name: parsed.data.name,
      itemName: selectedItem.name,
      quantity: parsed.data.quantity,
      total: calculateEstimatedTotal(selectedItem.price, parsed.data.quantity),
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-caramel">
          Demonstration Ordering Interface
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-foreground sm:text-5xl">
          Order Enquiry
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Select a category, choose any of our 21 menu items, and adjust the quantity to calculate
          an estimated total. This is a frontend demonstration only — no payments or real café
          orders are processed.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-md border border-border bg-card p-6 sm:p-8 lg:col-span-2"
        >
          {confirmation && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-md border border-caramel/50 bg-secondary p-4 text-sm text-foreground"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">
                  Demo Order Enquiry Recorded for {confirmation.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {confirmation.quantity} × {confirmation.itemName} — Estimated Total{" "}
                  {formatINR(confirmation.total)}. This is a student prototype demonstration; no
                  real order or payment has been sent to a café.
                </p>
              </div>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="order-name" className="block text-sm font-medium text-foreground">
                Full Name <span className="text-destructive">*</span>
              </label>
              <input
                id="order-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="order-email" className="block text-sm font-medium text-foreground">
                Email Address <span className="text-destructive">*</span>
              </label>
              <input
                id="order-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="order-phone" className="block text-sm font-medium text-foreground">
                Phone Number <span className="text-xs text-muted-foreground">(optional)</span>
              </label>
              <input
                id="order-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 00000 00000"
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>

            <div>
              <label htmlFor="order-category" className="block text-sm font-medium text-foreground">
                Category
              </label>
              <select
                id="order-category"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value as MenuCategory)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                {MENU_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="order-item" className="block text-sm font-medium text-foreground">
                Menu Item
              </label>
              <select
                id="order-item"
                value={selectedItem?.id ?? ""}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                {categoryItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatINR(item.price)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="order-quantity" className="block text-sm font-medium text-foreground">
                Quantity <span className="text-destructive">*</span>
              </label>
              <input
                id="order-quantity"
                type="number"
                min={1}
                max={50}
                value={quantityInput}
                onChange={(e) => setQuantityInput(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              {errors.quantity && (
                <p className="mt-1.5 text-xs text-destructive">{errors.quantity}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="order-instructions"
              className="block text-sm font-medium text-foreground"
            >
              Additional Instructions{" "}
              <span className="text-xs text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="order-instructions"
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Less sugar, extra hot, dine-in preference..."
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-espresso"
          >
            Submit Demo Order Enquiry
          </button>
        </form>

        {/* Live Order Summary Card */}
        {selectedItem && (
          <aside
            aria-label="Order enquiry summary"
            className="h-fit overflow-hidden rounded-md border border-border bg-card"
          >
            <div className="aspect-square overflow-hidden bg-secondary">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                loading="lazy"
                width={816}
                height={816}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-4 p-6">
              <h2 className="font-serif text-2xl font-medium text-foreground">Enquiry Summary</h2>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Selected Product</dt>
                  <dd className="font-medium text-foreground">{selectedItem.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Product Price</dt>
                  <dd className="font-medium text-foreground">{formatINR(selectedItem.price)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Quantity</dt>
                  <dd className="font-medium text-foreground">{displayQty}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-border pt-3 text-base">
                  <dt className="font-medium text-foreground">Estimated Total</dt>
                  <dd data-testid="estimated-total" className="font-semibold text-primary">
                    {formatINR(estimatedTotal)}
                  </dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Demonstration estimate only. No online payment or real order placement occurs.
              </p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}