import React from "react";
import { CATEGORIES } from "../data/products.js";
import CategoryCard from "../components/CategoryCard.jsx";

export default function CategoryList() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Shop by Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
