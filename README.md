# THE URBAN BREW — Specialty Café Website Prototype

A multi-page, luxury-minimalist website prototype for **THE URBAN BREW**, a fictional specialty café concept located on Rajpur Road, Dehradun, Uttarakhand, India.

Built as a first-year B.Tech Computer Science university project under **AI Foundations and Ethical AI**.

## Pages & Routes

- `/` — **Home**: Editorial hero, featured menu items, café story, why choose us, coffee & food highlights, atmosphere photography, clearly labeled fictional sample testimonials, opening hours, and location.
- `/menu` — **Menu**: All 21 specified products across 5 categories (`Hot Coffee`, `Cold Beverages`, `Tea`, `Snacks`, `Desserts`), each with its own individual photograph, description, and INR price, plus working category filters.
- `/about` — **About Us**: Story, philosophy, coffee culture, food craft, project motivation, and values, framed transparently as a fictional university project concept.
- `/contact` — **Contact Us**: Fictional demonstration contact details (`info@theurbanbrew.example`, `+91 00000 00000`, `@theurbanbrew_dehradun`), opening hours, and a validated frontend demonstration contact form.
- `/order` — **Order Enquiry**: Interactive demonstration order enquiry form with category selector, item selector, quantity input, and live estimated total calculation in INR.

## Project Structure

```text
src/
├── assets/            # Café photography and 21 individual menu item photographs
├── components/
│   ├── Navbar.tsx     # Responsive top navigation bar with active-route styling
│   └── Footer.tsx     # Site footer with brand info, links, demo contact, and student notice
├── data/
│   ├── cafe.ts        # Brand identity, fictional contact details, and sample testimonials
│   └── menu.ts        # All 21 menu items, categories, INR prices, and image imports
├── routes/
│   ├── __root.tsx     # Root HTML shell, Google Fonts, Navbar, Outlet, and Footer
│   ├── index.tsx      # Home page (/)
│   ├── menu.tsx       # Menu page (/menu)
│   ├── about.tsx      # About page (/about)
│   ├── contact.tsx    # Contact page (/contact)
│   └── order.tsx      # Order Enquiry page (/order)
├── styles.css         # Luxury Minimalist design tokens (warm ivory, coffee brown, espresso, caramel, soft beige)
└── test/
    └── urban-brew.test.ts  # Automated checks for 21 items, prices, contact details, and totals
```

## Running Locally

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

Run automated tests:

```sh
npm run test
```

## GitHub & Public Hosting

- **GitHub Sync**: In Lovable, open **Project Settings → Git** to connect your GitHub account and create a synced repository.
- **Public Hosting**: This app uses **TanStack Start** (SSR + Vite). **GitHub Pages** only serves static files and is not suitable for TanStack Start SSR without a server adapter. For a public URL anyone can open without logging into Lovable, publish directly via **Lovable Publish**, or deploy the connected GitHub repository to **Cloudflare Workers / Pages**, **Vercel**, or **Netlify**.

## Academic & Ethical AI Disclosure

This prototype was generated with AI assistance (Lovable). All contact details, testimonials, and form/order submissions are fictional frontend demonstrations — no real emails, orders, or payments are processed. Students remain responsible for reviewing, understanding, customizing, testing, and disclosing AI assistance in accordance with university guidelines.
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
