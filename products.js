(() => {
const products = [
  {
    id: "dew-cloud-cleanser",
    name: "Dew Cloud Cleanser",
    category: "Face Wash",
    skinType: ["Oily", "Combination", "Sensitive"],
    price: 549,
    rating: 4.8,
    shortDescription: "A soft gel cleanse for a fresh, comfortable finish.",
    image: "assets/images/photo-1556229010-6c3f2c9ca5f8.jpg",
    keyIngredient: "Green tea",
    stock: 99,
    popularity: 12
  },
  {
    id: "oat-milk-cleanser",
    name: "Oat Milk Comfort Cleanser",
    category: "Face Wash",
    skinType: ["Dry", "Sensitive", "Combination"],
    price: 599,
    rating: 4.7,
    shortDescription: "A soft, creamy cleanser for a comfortable wash.",
    image: "assets/images/photo-1556228578-0d85b1a4d571.jpg",
    keyIngredient: "Colloidal oat",
    stock: 99,
    popularity: 11
  },
  {
    id: "rosewater-toner",
    name: "Rosewater Balance Toner",
    category: "Toner",
    skinType: ["Oily", "Combination", "Sensitive"],
    price: 499,
    rating: 4.6,
    shortDescription: "An alcohol-free mist for a balanced-feeling routine.",
    image: "assets/images/photo-1608248543803-ba4f8c70ae0b.jpg",
    keyIngredient: "Rose water",
    stock: 99,
    popularity: 10
  },
  {
    id: "barrier-toner",
    name: "Barrier Dew Toner",
    category: "Toner",
    skinType: ["Dry", "Sensitive"],
    price: 649,
    rating: 4.8,
    shortDescription: "A hydrating layer for soft, replenished-feeling skin.",
    image: "assets/images/photo-1612817288484-6f916006741a.jpg",
    keyIngredient: "Panthenol",
    stock: 99,
    popularity: 9
  },
  {
    id: "vitamin-c-serum",
    name: "Morning Glow Vitamin C",
    category: "Face Serum",
    skinType: ["Oily", "Dry", "Combination"],
    price: 899,
    rating: 4.9,
    shortDescription: "A brightening daily serum for your morning routine.",
    image: "assets/images/photo-1601049541289-9b1b7bbbfe19.jpg",
    keyIngredient: "Vitamin C",
    stock: 99,
    popularity: 8
  },
  {
    id: "hyaluronic-serum",
    name: "Quench & Restore Serum",
    category: "Face Serum",
    skinType: ["Dry", "Sensitive", "Combination"],
    price: 799,
    rating: 4.7,
    shortDescription: "A light serum for dewy, hydrated-feeling skin.",
    image: "assets/images/photo-1570172619644-dfd03ed5d881.jpg",
    keyIngredient: "Hyaluronic acid",
    stock: 99,
    popularity: 7
  },
  {
    id: "niacinamide-serum",
    name: "Clear Day Niacinamide Serum",
    category: "Face Serum",
    skinType: ["Oily", "Combination", "Sensitive"],
    price: 749,
    rating: 4.5,
    shortDescription: "A feather-light serum for a balanced-looking complexion.",
    image: "assets/images/photo-1598440947619-2c35fc9aa908.jpg",
    keyIngredient: "Niacinamide",
    stock: 99,
    popularity: 6
  },
  {
    id: "ceramide-moisturizer",
    name: "Cloud Soft Ceramide Cream",
    category: "Moisturizer",
    skinType: ["Dry", "Sensitive"],
    price: 849,
    rating: 4.9,
    shortDescription: "A nourishing daily cream with barrier-supporting ceramides.",
    image: "assets/images/photo-1556228720-195a672e8a03.jpg",
    keyIngredient: "Ceramides",
    stock: 99,
    popularity: 5
  },
  {
    id: "gel-moisturizer",
    name: "Cactus Water Gel Cream",
    category: "Moisturizer",
    skinType: ["Oily", "Combination"],
    price: 699,
    rating: 4.6,
    shortDescription: "A cool, weightless gel with a fresh finish.",
    image: "assets/images/photo-1616394584738-fc6e612e71b9.jpg",
    keyIngredient: "Cactus water",
    stock: 99,
    popularity: 4
  },
  {
    id: "daily-spf",
    name: "Sun Day Everyday SPF 50",
    category: "Sunscreen",
    skinType: ["Oily", "Dry", "Combination", "Sensitive"],
    price: 799,
    rating: 4.8,
    shortDescription: "Comfortable broad-spectrum daily sun care.",
    image: "assets/images/photo-1611930022073-b7a4ba5fcccd.jpg",
    keyIngredient: "Zinc oxide",
    stock: 99,
    popularity: 3
  },
  {
    id: "mineral-spf",
    name: "Soft Shield Mineral SPF 40",
    category: "Sunscreen",
    skinType: ["Dry", "Sensitive"],
    price: 899,
    rating: 4.7,
    shortDescription: "A gentle mineral sunscreen for everyday use.",
    image: "assets/images/photo-1596755389378-c31d21fd1273.jpg",
    keyIngredient: "Mineral filters",
    stock: 99,
    popularity: 2
  },
  {
    id: "calm-clay-mask",
    name: "Calm & Clear Clay Mask",
    category: "Face Masks",
    skinType: ["Oily", "Combination"],
    price: 699,
    rating: 4.5,
    shortDescription: "A creamy rinse-off mask for a weekly reset.",
    image: "assets/images/photo-1601049541289-9b1b7bbbfe19.jpg",
    keyIngredient: "Kaolin clay",
    stock: 99,
    popularity: 1
  }
];

window.BEAUTIES_PRODUCTS = products.map((product) => ({
  ...product,
  skinTypes: product.skinType.map((type) => type.toLowerCase()),
  emoji: "✦",
  reviewCount: 0
}));
window.GLOWROOT_PRODUCTS = window.BEAUTIES_PRODUCTS;
window.BEAUTIES_CATEGORY_NAMES = Object.fromEntries(
  [...new Set(products.map(({ category }) => category))].map((category) => [category, category])
);
})();
