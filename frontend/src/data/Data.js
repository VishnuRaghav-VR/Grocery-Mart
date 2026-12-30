export const categories = [
  { id: 1, name: "Paan Corner", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-12/paan-corner_web.png" },
  { id: 2, name: "Dairy, Bread & Eggs", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-2_10.png" },
  { id: 3, name: "Fruits & Vegetables", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-3_9.png" },
  { id: 4, name: "Cold Drinks & Juices", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-4_9.png" },
  { id: 5, name: "Snacks & Munchies", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-5_4.png" },
  { id: 6, name: "Breakfast & Instant Food", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-6_5.png" },
  { id: 7, name: "Sweet Tooth", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-7_3.png" },
  { id: 8, name: "Bakery & Biscuits", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-8_4.png" },
  { id: 9, name: "Tea, Coffee & Milk Drinks", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2025-11/Slice-7-1_0.png" },
  { id: 10, name: "Atta, Rice & Dal", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-10.png" },
  { id: 11, name: "Masala, Oil & More", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-11.png" },
  { id: 12, name: "Sauces & Spreads", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-12.png" },
  { id: 13, name: "Chicken, Meat & Fish", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-13.png" },
  { id: 14, name: "Organic & Healthy Living", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-14.png" },
  { id: 15, name: "Baby Care", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-15.png" },
  { id: 16, name: "Pharma & Wellness", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-16.png" },
  { id: 17, name: "Cleaning Essentials", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-17.png" },
  { id: 18, name: "Home & Office", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-18.png" },
  { id: 19, name: "Personal Care", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-19.png" },
  { id: 20, name: "Pet Care", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/layout-engine/2022-11/Slice-20.png" },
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