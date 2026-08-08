import React from "react";
import { Link } from "react-router-dom";

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop/${category.id}`}
      className="group relative block overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow"
    >
      <img
        src={category.image}
        alt={category.name}
        className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-black/30 flex items-end p-5">
        <h3 className="text-white text-2xl font-semibold tracking-wide">
          {category.name}
        </h3>
      </div>
    </Link>
  );
}
