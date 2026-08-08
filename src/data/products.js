export const CATEGORIES = [
  {
    id: "men",
    name: "Men",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600",
  },
  {
    id: "women",
    name: "Women",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600",
  },
  {
    id: "kids",
    name: "Kids",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
  },
];

export const PRODUCTS = [
  // MEN
  { id: "m1", name: "Classic Denim Jacket", category: "men", price: 1899, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600" },
  { id: "m2", name: "Slim Fit Chinos", category: "men", price: 1299, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600" },
  { id: "m3", name: "Cotton Crew T-Shirt", category: "men", price: 499, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
  { id: "m4", name: "Leather Sneakers", category: "men", price: 2599, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600" },
  { id: "m5", name: "Formal Blazer", category: "men", price: 3499, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600" },
  { id: "m6", name: "Casual Hoodie", category: "men", price: 1599, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" },

  // WOMEN
  { id: "w1", name: "Floral Summer Dress", category: "women", price: 1799, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600" },
  { id: "w2", name: "High-Waist Jeans", category: "women", price: 1499, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600" },
  { id: "w3", name: "Silk Blouse", category: "women", price: 1299, image: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600" },
  { id: "w4", name: "Handbag - Tan", category: "women", price: 2299, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
  { id: "w5", name: "Running Shoes", category: "women", price: 2199, image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=600" },
  { id: "w6", name: "Winter Overcoat", category: "women", price: 3999, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600" },

  // KIDS
  { id: "k1", name: "Dino Print T-Shirt", category: "kids", price: 399, image: "https://images.unsplash.com/photo-1519457851160-64ecb1b1e0b0?w=600" },
  { id: "k2", name: "Kids Denim Overalls", category: "kids", price: 899, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600" },
  { id: "k3", name: "Rainbow Sneakers", category: "kids", price: 1099, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600" },
  { id: "k4", name: "Fleece Jacket", category: "kids", price: 1299, image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600" },
  { id: "k5", name: "School Backpack", category: "kids", price: 999, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
  { id: "k6", name: "Cotton Pyjama Set", category: "kids", price: 699, image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600" },
];

export function getProductsByCategory(categoryId) {
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function getCategoryById(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId);
}
