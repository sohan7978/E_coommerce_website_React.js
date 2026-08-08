import React from "react";
import { Link, useParams } from "react-router-dom";
import { getProductsByCategory, getCategoryById } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function CategoryProducts() {
  const { category } = useParams(); // nested route param, e.g. "men"
  const { addToCart } = useCart();

  const categoryInfo = getCategoryById(category);
  const products = getProductsByCategory(category);

  if (!categoryInfo) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600">Category not found.</p>
        <Link to="/shop" className="text-brand-600 font-medium">
          &larr; Back to categories
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {categoryInfo.name}'s Collection
        </h2>
        <Link to="/shop" className="text-sm text-brand-600 font-medium">
          &larr; All categories
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}
