import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { totalItems } = useCart();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? "bg-brand-600 text-white" : "text-gray-700 hover:bg-brand-50"
    }`;

  return (
    <nav className="bg-white shadow sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/shop" className="text-2xl font-bold text-brand-600">
          ShopKart
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/shop" end className={linkClass}>
            Categories
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            {totalItems > 0 && (
              <span className="ml-2 inline-flex items-center justify-center bg-brand-600 text-white text-xs rounded-full h-5 w-5">
                {totalItems}
              </span>
            )}
          </NavLink>
          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
