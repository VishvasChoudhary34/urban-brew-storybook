import espressoImg from "@/assets/menu/espresso.jpg";
import americanoImg from "@/assets/menu/americano.jpg";
import cappuccinoImg from "@/assets/menu/cappuccino.jpg";
import cafeLatteImg from "@/assets/menu/cafe-latte.jpg";
import mochaImg from "@/assets/menu/mocha.jpg";
import icedAmericanoImg from "@/assets/menu/iced-americano.jpg";
import icedLatteImg from "@/assets/menu/iced-latte.jpg";
import coldCoffeeImg from "@/assets/menu/cold-coffee.jpg";
import caramelFrappeImg from "@/assets/menu/caramel-frappe.jpg";
import masalaChaiImg from "@/assets/menu/masala-chai.jpg";
import greenTeaImg from "@/assets/menu/green-tea.jpg";
import icedLemonTeaImg from "@/assets/menu/iced-lemon-tea.jpg";
import vegGrilledSandwichImg from "@/assets/menu/veg-grilled-sandwich.jpg";
import paneerTikkaSandwichImg from "@/assets/menu/paneer-tikka-sandwich.jpg";
import classicVegBurgerImg from "@/assets/menu/classic-veg-burger.jpg";
import periPeriFriesImg from "@/assets/menu/peri-peri-fries.jpg";
import garlicBreadImg from "@/assets/menu/garlic-bread.jpg";
import chocolateBrownieImg from "@/assets/menu/chocolate-brownie.jpg";
import blueberryCheesecakeImg from "@/assets/menu/blueberry-cheesecake.jpg";
import chocolateWaffleImg from "@/assets/menu/chocolate-waffle.jpg";
import tiramisuCupImg from "@/assets/menu/tiramisu-cup.jpg";

export type MenuCategory = "Hot Coffee" | "Cold Beverages" | "Tea" | "Snacks" | "Desserts";

export const MENU_CATEGORIES: MenuCategory[] = [
  "Hot Coffee",
  "Cold Beverages",
  "Tea",
  "Snacks",
  "Desserts",
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  dietary: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  // CATEGORY A: HOT COFFEE (5)
  {
    id: "espresso",
    dietary: "Plant-based recipe · Caffeine",
    name: "Espresso",
    category: "Hot Coffee",
    price: 99,
    description: "Concentrated single-origin shot with a velvety hazelnut-hued crema and clean dark cocoa finish.",
    image: espressoImg,
    alt: "Fresh shot of Espresso with golden crema in a matte ivory demitasse cup",
  },
  {
    id: "americano",
    dietary: "Plant-based recipe · Caffeine",
    name: "Americano",
    category: "Hot Coffee",
    price: 129,
    description: "Double espresso lengthened with hot filtered water for a crisp, aromatic black coffee.",
    image: americanoImg,
    alt: "Steaming hot Americano black coffee in a stoneware mug on an oak table",
  },
  {
    id: "cappuccino",
    dietary: "Contains milk · Caffeine",
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 159,
    description: "Balanced espresso folded with steamed milk and a thick, pillowy microfoam crown.",
    image: cappuccinoImg,
    alt: "Artisan Cappuccino with heart latte art in an ivory ceramic cup and saucer",
    featured: true,
  },
  {
    id: "cafe-latte",
    dietary: "Contains milk · Caffeine",
    name: "Café Latte",
    category: "Hot Coffee",
    price: 169,
    description: "Silky steamed milk poured over rich espresso, finished with delicate rosetta art.",
    image: cafeLatteImg,
    alt: "Creamy Café Latte with rosetta latte art in a tall stoneware cup",
  },
  {
    id: "mocha",
    dietary: "Contains milk · Caffeine",
    name: "Mocha",
    category: "Hot Coffee",
    price: 189,
    description: "Espresso whisked with dark couverture chocolate and steamed milk, dusted with cocoa.",
    image: mochaImg,
    alt: "Rich chocolate Mocha topped with cocoa-dusted foam in an espresso ceramic mug",
  },

  // CATEGORY B: COLD BEVERAGES (4)
  {
    id: "iced-americano",
    dietary: "Plant-based recipe · Caffeine",
    name: "Iced Americano",
    category: "Cold Beverages",
    price: 149,
    description: "Chilled espresso poured over crystal-clear ice and cold water for a crisp afternoon refresh.",
    image: icedAmericanoImg,
    alt: "Iced Americano swirling in a fluted glass over clear ice cubes",
  },
  {
    id: "iced-latte",
    dietary: "Contains milk · Caffeine",
    name: "Iced Latte",
    category: "Cold Beverages",
    price: 179,
    description: "Layered cold milk and fresh espresso over ice — smooth, mellow, and naturally sweet.",
    image: icedLatteImg,
    alt: "Layered Iced Latte in a tall clear glass on a sunlit travertine table",
    featured: true,
  },
  {
    id: "cold-coffee",
    dietary: "Typically contains milk · Caffeine",
    name: "Cold Coffee",
    category: "Cold Beverages",
    price: 189,
    description: "Classic café-style blended iced coffee spun thick and frothy with a hint of dark cocoa.",
    image: coldCoffeeImg,
    alt: "Thick frothy Cold Coffee in a tall glass dusted with cocoa on a walnut table",
  },
  {
    id: "caramel-frappe",
    dietary: "Contains milk · Caffeine",
    name: "Caramel Frappé",
    category: "Cold Beverages",
    price: 219,
    description: "Velvety blended coffee infused with toasted caramel, finished with whipped cream and caramel drizzle.",
    image: caramelFrappeImg,
    alt: "Caramel Frappé topped with whipped cream and golden caramel drizzle",
  },

  // CATEGORY C: TEA (3)
  {
    id: "masala-chai",
    dietary: "Contains milk · Caffeine",
    name: "Masala Chai",
    category: "Tea",
    price: 89,
    description: "Assam black tea slow-simmered with crushed green cardamom, ginger, cinnamon, and milk.",
    image: masalaChaiImg,
    alt: "Steaming Masala Chai in a handmade terracotta-glazed cup with cardamom and cinnamon",
  },
  {
    id: "green-tea",
    dietary: "Plant-based recipe · Caffeine",
    name: "Green Tea",
    category: "Tea",
    price: 99,
    description: "Delicate whole-leaf Himalayan green tea steeped gently for a clean, floral infusion.",
    image: greenTeaImg,
    alt: "Whole-leaf Green Tea in a clear glass teapot and cup on an oak tray",
  },
  {
    id: "iced-lemon-tea",
    dietary: "Plant-based recipe · Caffeine",
    name: "Iced Lemon Tea",
    category: "Tea",
    price: 129,
    description: "Chilled brewed black tea brightened with fresh citrus slices and garden mint over ice.",
    image: icedLemonTeaImg,
    alt: "Refreshing Iced Lemon Tea with lemon slices and fresh mint in a tall glass",
  },

  // CATEGORY D: SNACKS (5)
  {
    id: "veg-grilled-sandwich",
    dietary: "Vegetarian · Contains wheat & milk",
    name: "Veg Grilled Sandwich",
    category: "Snacks",
    price: 169,
    description: "Crisp artisanal bread layered with garden vegetables, house mint chutney, and melted cheese.",
    image: vegGrilledSandwichImg,
    alt: "Golden Veg Grilled Sandwich sliced diagonally on a matte ivory plate",
  },
  {
    id: "paneer-tikka-sandwich",
    dietary: "Contains wheat & milk · Mayo may contain egg",
    name: "Paneer Tikka Sandwich",
    category: "Snacks",
    price: 199,
    description: "Smoky spiced grilled paneer, caramelized onions, and herbed mint mayo on toasted sourdough.",
    image: paneerTikkaSandwichImg,
    alt: "Paneer Tikka Sandwich on toasted sourdough sliced in half on a stoneware plate",
    featured: true,
  },
  {
    id: "classic-veg-burger",
    dietary: "Contains wheat & milk · Bun may contain egg",
    name: "Classic Veg Burger",
    category: "Snacks",
    price: 189,
    description: "Herb-crusted vegetable patty, melted cheddar, crisp lettuce, and house sauce in a toasted brioche bun.",
    image: classicVegBurgerImg,
    alt: "Classic Veg Burger on a toasted brioche bun with cheddar, lettuce, and tomato",
  },
  {
    id: "peri-peri-fries",
    dietary: "Spicy · Dip may contain milk or egg",
    name: "Peri Peri Fries",
    category: "Snacks",
    price: 139,
    description: "Golden skin-on fries tossed in smoky peri peri spice, served with roasted garlic dip.",
    image: periPeriFriesImg,
    alt: "Crispy Peri Peri Fries in a ceramic bowl with creamy garlic dip",
  },
  {
    id: "garlic-bread",
    dietary: "Vegetarian · Contains wheat & milk",
    name: "Garlic Bread",
    category: "Snacks",
    price: 149,
    description: "Warm oven-toasted baguette slices brushed with roasted garlic herb butter and fresh parsley.",
    image: garlicBreadImg,
    alt: "Toasted Garlic Bread slices brushed with garlic herb butter and parsley",
  },

  // CATEGORY E: DESSERTS (4)
  {
    id: "chocolate-brownie",
    dietary: "Typically contains wheat, milk & egg",
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 149,
    description: "Dense, fudgy dark chocolate square with a crackly top and warm dark chocolate drizzle.",
    image: chocolateBrownieImg,
    alt: "Fudgy dark Chocolate Brownie square drizzled with melted chocolate on a stoneware plate",
  },
  {
    id: "blueberry-cheesecake",
    dietary: "Typically contains wheat, milk & egg",
    name: "Blueberry Cheesecake",
    category: "Desserts",
    price: 229,
    description: "Creamy baked cheesecake on a buttery biscuit base, crowned with glossy blueberry compote.",
    image: blueberryCheesecakeImg,
    alt: "Slice of baked Blueberry Cheesecake topped with blueberry compote and fresh berries",
  },
  {
    id: "chocolate-waffle",
    dietary: "Typically contains wheat, milk & egg",
    name: "Chocolate Waffle",
    category: "Desserts",
    price: 199,
    description: "Crisp golden Belgian waffle finished with rich dark chocolate ganache and a cocoa dusting.",
    image: chocolateWaffleImg,
    alt: "Golden Belgian Chocolate Waffle drizzled with dark chocolate sauce",
  },
  {
    id: "tiramisu-cup",
    dietary: "Typically contains wheat, milk & egg · Caffeine",
    name: "Tiramisu Cup",
    category: "Desserts",
    price: 219,
    description: "Espresso-soaked savoiardi layered with airy mascarpone cream and fine dark cocoa powder.",
    image: tiramisuCupImg,
    alt: "Layered Tiramisu Cup in a clear glass dusted with dark cocoa powder",
    featured: true,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}