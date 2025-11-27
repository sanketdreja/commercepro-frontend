export const PRODUCTS = [
  {
    id: "aurora-running-shoes",
    name: "Aurora Running Shoes",
    category: "Footwear",
    price: 4999,
    currency: "INR",
    rating: 4.6,
    ratingCount: 128,
    inStock: true,
    badge: "Bestseller",
    descriptionShort:
      "Lightweight running shoes built for everyday training and long-distance comfort.",
  },
  {
    id: "lumen-wireless-headphones",
    name: "Lumen Wireless Headphones",
    category: "Electronics",
    price: 7999,
    currency: "INR",
    rating: 4.8,
    ratingCount: 342,
    inStock: true,
    badge: "Top Rated",
    descriptionShort:
      "Noise-cancelling over-ear headphones with 30 hours of battery life.",
  },
  {
    id: "zenith-smartwatch",
    name: "Zenith Smartwatch",
    category: "Wearables",
    price: 9999,
    currency: "INR",
    rating: 4.4,
    ratingCount: 210,
    inStock: true,
    badge: "New",
    descriptionShort:
      "AMOLED smartwatch with fitness tracking and notification sync.",
  },
  {
    id: "nebula-laptop-backpack",
    name: "Nebula Laptop Backpack",
    category: "Accessories",
    price: 2999,
    currency: "INR",
    rating: 4.3,
    ratingCount: 89,
    inStock: true,
    badge: "Trending",
    descriptionShort:
      "Water-resistant backpack with padded laptop sleeve and organizer pockets.",
  },
  {
    id: "ember-ceramic-mug-set",
    name: "Ember Ceramic Mug Set",
    category: "Home & Living",
    price: 1499,
    currency: "INR",
    rating: 4.1,
    ratingCount: 54,
    inStock: false,
    badge: "Out of Stock",
    descriptionShort:
      "Minimal ceramic mug set for coffee, tea, and evening chai.",
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
