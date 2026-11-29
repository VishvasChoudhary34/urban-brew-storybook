import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, formatINR, type MenuCategory } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu (21 Items) | THE URBAN BREW — Dehradun" },
      {
        name: "description",
        content:
          "Explore all 21 handcrafted menu items at THE URBAN BREW: Hot Coffee, Cold Beverages, Tea, Snacks, and Desserts with individual photography and INR pricing.",
      },
      { property: "og:title", content: "Menu | THE URBAN BREW" },
      {
        property: "og:description",
        content:
          "Complete visual café menu featuring 21 coffees, teas, snacks, and desserts in Dehradun.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

type FilterValue = "All Products" | MenuCategory;
const FILTERS: FilterValue[] = ["All Products", ...MENU_CATEGORIES];

function MenuPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All Products");

  const filteredItems =
    activeFilter === "All Products"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-caramel">
          Curated Selection
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-foreground sm:text-5xl">
          Our Menu
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Twenty-one handcrafted coffees, teas, freshly grilled snacks, and house desserts —
          photographed individually and priced transparently in Indian Rupees.
        </p>
      </div>

      <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground">Dietary notes reflect typical recipes, not verified ingredients. Allergens and cross-contact may vary; confirm before ordering, especially for allergies.</p>

      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter menu by category"
        className="mt-10 flex flex-wrap gap-2 border-b border-border pb-6"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={
                isActive
                  ? "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors"
                  : "rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              }
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>
          Showing <span className="font-semibold text-foreground">{filteredItems.length}</span>{" "}
          {filteredItems.length === 1 ? "item" : "items"}
          {activeFilter !== "All Products" ? ` in ${activeFilter}` : " across all 5 categories"}
        </p>
        <Link
          to="/order"
          className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-caramel"
        >
          Place an Order Enquiry
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md"
          >
            <div className="aspect-square overflow-hidden bg-secondary">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width={816}
                height={816}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-caramel">
                {item.category}
              </span>
              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl font-medium text-foreground">{item.name}</h2>
                <span className="shrink-0 text-base font-semibold text-primary">
                  {formatINR(item.price)}
                </span>
              </div>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <p className="mt-4 flex items-start gap-2 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground"><Leaf aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel" />{item.dietary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}