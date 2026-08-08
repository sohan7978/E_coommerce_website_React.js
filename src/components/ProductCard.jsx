import React from "react";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <h4 className="font-medium text-gray-800">{product.name}</h4>
        <p className="text-brand-600 font-semibold mt-1">₹{product.price}</p>
        <button
          onClick={() => onAddToCart(product)}
          className="mt-auto pt-4 w-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium py-2 rounded-md transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
