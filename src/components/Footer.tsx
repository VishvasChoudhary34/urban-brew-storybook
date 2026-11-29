import { Link } from "@tanstack/react-router";
import { CAFE_INFO } from "@/data/cafe";

export function Footer() {
  return (
    <footer className="border-t border-border bg-espresso text-espresso-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-serif text-2xl font-semibold tracking-[0.12em]">
              {CAFE_INFO.name}
            </p>
            <p className="text-sm tracking-wide text-caramel">{CAFE_INFO.tagline}</p>
            <p className="text-xs leading-relaxed text-espresso-foreground/75">
              A contemporary specialty café concept in {CAFE_INFO.shortLocation} crafted for
              students, professionals, and coffee enthusiasts.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-espresso-foreground">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-espresso-foreground/80">
              <li>
                <Link to="/" className="transition-colors hover:text-caramel">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition-colors hover:text-caramel">
                  Menu (21 Items)
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-caramel">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-caramel">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/order" className="transition-colors hover:text-caramel">
                  Order Enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-espresso-foreground">
              Visit &amp; Hours
            </h3>
            <p className="text-sm leading-relaxed text-espresso-foreground/80">
              {CAFE_INFO.location}
            </p>
            <p className="text-sm text-espresso-foreground/80">{CAFE_INFO.hours}</p>
            <p className="text-xs text-caramel/90">Fictional demonstration details</p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-espresso-foreground">
              Contact (Demo)
            </h3>
            <ul className="space-y-2 text-sm text-espresso-foreground/80">
              <li>Email: {CAFE_INFO.email}</li>
              <li>Mobile: {CAFE_INFO.phone}</li>
              <li>Instagram: {CAFE_INFO.instagram}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-espresso-foreground/15 pt-6 text-xs leading-relaxed text-espresso-foreground/70 sm:flex sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.name} — Student Project Prototype (B.Tech CSE,
            AI Foundations &amp; Ethical AI). Fictional café concept.
          </p>
          <p className="mt-2 sm:mt-0">No real orders, payments, or emails are processed.</p>
        </div>
      </div>
    </footer>
  );
}