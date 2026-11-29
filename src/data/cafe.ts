export const CAFE_INFO = {
  name: "THE URBAN BREW",
  tagline: "Coffee. Food. Community.",
  location: "Rajpur Road area, Dehradun, Uttarakhand, India",
  shortLocation: "Rajpur Road, Dehradun",
  email: "info@theurbanbrew.example",
  phone: "+91 00000 00000",
  instagram: "@theurbanbrew_dehradun",
  hours: "Monday to Sunday, 9:00 AM – 10:00 PM",
  projectNotice:
    "Fictional café concept created as a first-year B.Tech Computer Science student project prototype under AI Foundations and Ethical AI.",
  demoDetailsNotice:
    "All contact details, opening hours, and order or enquiry submissions on this website are fictional demonstration information.",
} as const;

export interface SampleTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: "t1",
    quote:
      "A calm, sunlit corner on Rajpur Road where I can finish a morning assignment over a balanced Cappuccino without feeling rushed.",
    author: "Aarav S.",
    role: "Fictional Sample — University Student",
  },
  {
    id: "t2",
    quote:
      "The Paneer Tikka Sandwich and Iced Americano make it my go-to spot for casual client catch-ups between meetings.",
    author: "Meera K.",
    role: "Fictional Sample — Product Designer",
  },
  {
    id: "t3",
    quote:
      "Thoughtful interiors, warm lighting, and a Tiramisu Cup that pairs effortlessly with an afternoon Espresso.",
    author: "Rohan V.",
    role: "Fictional Sample — Coffee Enthusiast",
  },
];