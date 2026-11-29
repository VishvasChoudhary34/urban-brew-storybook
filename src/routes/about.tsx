import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import cafeInteriorAboutImg from "@/assets/cafe-interior-about.jpg";
import cafeAtmosphereImg from "@/assets/cafe-atmosphere.jpg";
import { CAFE_INFO } from "@/data/cafe";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | THE URBAN BREW — Dehradun" },
      {
        name: "description",
        content:
          "Discover the story, philosophy, coffee culture, food craft, and values behind THE URBAN BREW — a fictional specialty café concept in Dehradun.",
      },
      { property: "og:title", content: "About Us | THE URBAN BREW" },
      {
        property: "og:description",
        content:
          "The story, philosophy, and values behind THE URBAN BREW, a student-built café prototype.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    title: "Consistency in Every Cup",
    detail:
      "Measured grind, clean water, and attentive milk texturing so your morning Cappuccino tastes just as balanced tomorrow.",
  },
  {
    title: "Warm Hospitality",
    detail:
      "A space where first-time visitors, university students, and regulars feel equally welcome without pretension.",
  },
  {
    title: "Honest Ingredients",
    detail:
      "Fresh produce, whole spices for our Masala Chai, and house-prepared sandwiches and desserts with straightforward pricing.",
  },
  {
    title: "Space for Community",
    detail:
      "Quiet tables for focused study, comfortable seating for conversation, and an unhurried rhythm along Rajpur Road.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-caramel">
          Fictional University Project Concept
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium text-foreground sm:text-5xl">
          About {CAFE_INFO.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {CAFE_INFO.projectNotice} Designed around the atmosphere of {CAFE_INFO.shortLocation}, it
          imagines a modern, luxury-minimalist café for students, working professionals, and coffee
          enthusiasts.
        </p>
      </div>

      {/* Hero Interior Photo */}
      <div className="mt-12 overflow-hidden rounded-md bg-secondary">
        <img
          src={cafeInteriorAboutImg}
          alt="Sunlit seating corner at The Urban Brew with oak tables, linen chairs, and mountain view"
          loading="lazy"
          width={1280}
          height={960}
          className="aspect-[16/9] w-full object-cover"
        />
      </div>

      {/* Our Story & Philosophy */}
      <section className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl font-medium text-foreground">Our Story</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {CAFE_INFO.name} was envisioned as a calm third place in Dehradun — somewhere between
            campus lecture halls and city workspaces. Inspired by the foothill light along Rajpur
            Road, the concept pairs warm travertine, dark walnut, and linen textures with an
            approachable menu of 21 carefully chosen items.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-medium text-foreground">Our Philosophy</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Luxury minimalism means removing clutter so the essentials stand out: well-extracted
            espresso, freshly toasted bread, thoughtful lighting, and unhurried conversation.
            Coffee. Food. Community.
          </p>
        </div>
      </section>

      {/* Coffee Culture & Food */}
      <section className="mt-16 grid items-center gap-12 border-y border-border py-16 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground">Our Coffee Culture</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              From a focused ₹99 Espresso to a layered Iced Latte or slow-simmered Masala Chai, our
              beverage programme respects both contemporary specialty coffee craft and everyday
              Indian café favourites.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-medium text-foreground">Our Food</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every snack and dessert is designed to complement a cup — crisp Veg Grilled and Paneer
              Tikka Sandwiches, Classic Veg Burger, Peri Peri Fries, Garlic Bread, and four classic
              desserts including Blueberry Cheesecake and Tiramisu Cup.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-md bg-secondary">
          <img
            src={cafeAtmosphereImg}
            alt="Barista pouring latte art at The Urban Brew coffee bar"
            loading="lazy"
            width={1280}
            height={960}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      {/* Why We Created The Urban Brew */}
      <section className="mt-16 rounded-md border border-border bg-secondary/50 p-8 sm:p-10">
        <h2 className="font-serif text-3xl font-medium text-foreground">
          Why We Created The Urban Brew
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          As a first-year B.Tech Computer Science project under AI Foundations and Ethical AI, our
          goal was to design and build a realistic, accessible, multi-page hospitality website from
          the ground up — demonstrating clean frontend architecture, responsive layouts, transparent
          AI-assistance disclosure, and honest demonstration forms without pretending to be a real
          operating business.
        </p>
      </section>

      {/* Our Values */}
      <section className="mt-16">
        <h2 className="font-serif text-3xl font-medium text-foreground">Our Values</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val, idx) => (
            <div key={val.title} className="border-t border-border pt-5">
              <span className="font-serif text-xl text-caramel">0{idx + 1}</span>
              <h3 className="mt-2 font-serif text-xl font-medium text-foreground">{val.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{val.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-espresso"
        >
          Explore the 21-Item Menu
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          Visit Contact Page
        </Link>
      </div>
    </div>
  );
}