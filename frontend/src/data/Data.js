export const categories = [
  { id: 1, name: "Paan Corner", icon: "🍃" },
  { id: 2, name: "Dairy, Bread & Eggs", icon: "🥛" },
  { id: 3, name: "Fruits & Vegetables", icon: "🍌" },
  { id: 4, name: "Cold Drinks & Juices", icon: "🥤" },
  { id: 5, name: "Snacks & Munchies", icon: "🍟" },
  { id: 6, name: "Breakfast & Instant Food", icon: "🥣" },
  { id: 7, name: "Sweet Tooth", icon: "🍫" },
  { id: 8, name: "Bakery & Biscuits", icon: "🍪" },
  { id: 9, name: "Tea, Coffee & Milk Drinks", icon: "☕" },
  { id: 10, name: "Atta, Rice & Dal", icon: "🌾" },
  { id: 11, name: "Masala, Oil & More", icon: "🌶️" },
  { id: 12, name: "Sauces & Spreads", icon: "🍯" },
  { id: 13, name: "Chicken, Meat & Fish", icon: "🍗" },
  { id: 14, name: "Organic & Healthy Living", icon: "🥬" },
  { id: 15, name: "Baby Care", icon: "🍼" },
  { id: 16, name: "Pharma & Wellness", icon: "💊" },
  { id: 17, name: "Cleaning Essentials", icon: "🧹" },
  { id: 18, name: "Home & Office", icon: "🧻" },
  { id: 19, name: "Personal Care", icon: "🧴" },
  { id: 20, name: "Pet Care", icon: "🐾" },
];

export const dropdownCategories = [
  "Fruits & Vegetables",
  "Dairy & Bakery",
  "Rice, Atta & Dal",
  "Oil & Ghee",
  "Masala & Spices",
  "Snacks & Namkeen",
  "Beverages",
  "Breakfast & Cereals",
  "Biscuits & Cookies",
  "Chocolates & Sweets",
  "Personal Care",
  "Household Essentials",
  "Cleaning Supplies",
  "Baby Care",
  "Dry Fruits & Nuts",
  "Frozen Foods",
  "Meat & Seafood",
  "Pet Care",
];

export const productSections = [
  {
    title: "Dairy, Bread & Eggs",
    categoryPath: "/shop/dairy-bread-eggs",
  },
  {
    title: "Fruits & Vegetables",
    categoryPath: "/shop/fruits-vegetables",
  },
  {
    title: "Cold Drinks & Juices",
    categoryPath: "/shop/cold-drinks-juices",
  },
  {
    title: "Snacks & Munchies",
    categoryPath: "/shop/snacks-munchies",
  },
  {
    title: "Breakfast & Instant Food",
    categoryPath: "/shop/breakfast-instant-food",
  },
  {
    title: "Sweet Tooth",
    categoryPath: "/shop/sweet-tooth",
  },
  {
    title: "Bakery & Biscuits",
    categoryPath: "/shop/bakery-biscuits",
  },
];

export const categorySlugFor = (name) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const categoryPathFor = (name) => {
  const section = productSections.find(
    (item) => item.title.toLowerCase() === name.toLowerCase(),
  );
  if (section) return section.categoryPath;
  if (name.toLowerCase() === "best deals") return "/offers";

  return `/shop/${categorySlugFor(name)}`;
};