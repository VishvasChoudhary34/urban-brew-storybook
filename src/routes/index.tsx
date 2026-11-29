import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Coffee, MapPin, Sparkles, UtensilsCrossed } from "lucide-react";
import cafeHeroImg from "@/assets/cafe-hero.jpg";
import cafeAtmosphereImg from "@/assets/cafe-atmosphere.jpg";
import { CAFE_INFO, SAMPLE_TESTIMONIALS } from "@/data/cafe";
import { MENU_ITEMS, formatINR } from "@/data/menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THE URBAN BREW — Specialty Café in Dehradun" },
      {
        name: "description",
        content:
          "THE URBAN BREW on Rajpur Road, Dehradun. Coffee. Food. Community. Explore 21 handcrafted coffees, teas, snacks, and desserts.",
      },
      { property: "og:title", content: "THE URBAN BREW — Specialty Café in Dehradun" },
      {
        property: "og:description",
        content:
          "Coffee. Food. Community. A luxury-minimalist café concept on Rajpur Road, Dehradun.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURED_ITEMS = MENU_ITEMS.filter((item) => item.featured);

const WHY_CHOOSE = [
  {
    title: "Small-Batch Specialty Coffee",
    description:
      "Every espresso, cappuccino, and cold brew is calibrated for balance, clarity, and a clean finish.",
  },
  {
    title: "Freshly Prepared Café Kitchen",
    description:
      "Toasted sourdough sandwiches, crisp fries, and house desserts prepared fresh to pair with your cup.",
  },
  {
    title: "Designed for Focus & Conversation",
    description:
      "Sunlit travertine and warm walnut interiors suited equally to university study sessions and casual meetings.",
  },
  {
    title: "Heart of Rajpur Road",
    description:
      "A calm, welcoming neighbourhood sanctuary in Dehradun open seven days a week from morning to evening.",
  },
];

function Index() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-espresso text-espresso-foreground">
        <img
          src={cafeHeroImg}
          alt="Sunlit interior of The Urban Brew café with travertine espresso bar and walnut shelving"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/20" />

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-caramel">
            {CAFE_INFO.tagline}
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
            Specialty Coffee &amp; Quiet Craft on Rajpur Road
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso-foreground/85 sm:text-lg">
            Welcome to {CAFE_INFO.name} in Dehradun — a contemporary café where students,
            professionals, and coffee lovers gather over balanced brews and freshly plated food.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-md bg-background px-6 py-3.5 text-sm font-medium tracking-wide text-foreground transition-colors hover:bg-secondary"
            >
              Explore Our Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-espresso-foreground/40 px-6 py-3.5 text-sm font-medium tracking-wide text-espresso-foreground transition-colors hover:bg-espresso-foreground/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED MENU PRODUCTS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
              Featured from the Bar &amp; Kitchen
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              A glimpse of our 21-item menu — crafted with individual care and priced clearly in
              Indian Rupees.
            </p>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-caramel"
          >
            View All 21 Items
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md"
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
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {item.category}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-medium text-foreground">{item.name}</h3>
                  <span className="text-sm font-semibold text-primary">
                    {formatINR(item.price)}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OUR CAFÉ STORY & ATMOSPHERE */}
      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-md bg-secondary">
            <img
              src={cafeAtmosphereImg}
              alt="Barista pouring velvety steamed milk into a handmade stoneware coffee cup at The Urban Brew"
              loading="lazy"
              width={1280}
              height={960}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
              Our Café Story
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Conceived along the leafy stretch of Rajpur Road in Dehradun, {CAFE_INFO.name} brings
              together the precision of specialty coffee and the unhurried warmth of a neighbourhood
              living room.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you arrive early for a quiet Espresso before lectures, meet colleagues over a
              Paneer Tikka Sandwich, or linger into the evening with Blueberry Cheesecake, every
              detail is shaped for comfort and calm.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-espresso"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THE URBAN BREW */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
          Why Choose The Urban Brew
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((pillar, index) => (
            <div key={pillar.title} className="border-t border-border pt-6">
              <span className="font-serif text-2xl text-caramel">0{index + 1}</span>
              <h3 className="mt-3 font-serif text-xl font-medium text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* COFFEE & FOOD HIGHLIGHTS */}
      <section className="border-y border-border bg-espresso text-espresso-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <Coffee className="h-6 w-6 text-caramel" />
            <h3 className="mt-4 font-serif text-2xl font-medium">Hot &amp; Iced Coffee</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-foreground/80">
              Nine espresso-based classics from a ₹99 Espresso to a velvety ₹219 Caramel Frappé,
              brewed to order.
            </p>
          </div>
          <div>
            <UtensilsCrossed className="h-6 w-6 text-caramel" />
            <h3 className="mt-4 font-serif text-2xl font-medium">Savory Café Snacks</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-foreground/80">
              Grilled sourdough sandwiches, Classic Veg Burger, Peri Peri Fries, and herb-brushed
              Garlic Bread.
            </p>
          </div>
          <div>
            <Sparkles className="h-6 w-6 text-caramel" />
            <h3 className="mt-4 font-serif text-2xl font-medium">Teas &amp; Desserts</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-foreground/80">
              Slow-simmered Masala Chai, Himalayan Green Tea, Chocolate Brownie, Waffle, Cheesecake,
              and Tiramisu Cup.
            </p>
          </div>
        </div>
      </section>

      {/* FICTIONAL SAMPLE TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
              Guest Impressions
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Fictional sample testimonials for demonstration purposes
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-md border border-border bg-card p-6"
            >
              <p className="font-serif text-lg italic leading-relaxed text-foreground">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-medium text-foreground">{item.author}</p>
                <p className="text-xs text-muted-foreground">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* OPENING HOURS & LOCATION */}
      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-md border border-border bg-card p-8">
            <Clock className="h-5 w-5 text-caramel" />
            <h2 className="mt-3 font-serif text-2xl font-medium text-foreground">Opening Hours</h2>
            <p className="mt-2 text-base font-medium text-primary">{CAFE_INFO.hours}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Fictional demonstration schedule for the Rajpur Road concept.
            </p>
          </div>
          <div className="rounded-md border border-border bg-card p-8">
            <MapPin className="h-5 w-5 text-caramel" />
            <h2 className="mt-3 font-serif text-2xl font-medium text-foreground">Location</h2>
            <p className="mt-2 text-base font-medium text-primary">{CAFE_INFO.location}</p>
            <div className="mt-4">
              <Link
                to="/order"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-caramel"
              >
                Try the Order Enquiry Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
