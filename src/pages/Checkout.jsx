import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Checkout() {
  const { items, subtotal, discountAmount, total, appliedCoupon, clearCart } =
    useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  function handleConfirm() {
    alert("Order placed successfully! Thank you for shopping with ShopKart.");
    clearCart();
    navigate("/shop");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Bill</h2>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold text-gray-800 mb-4">
            Items ({items.length})
          </h3>
          <div className="divide-y">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between py-2 text-sm">
                <span className="text-gray-700">
                  {item.name} × {item.qty}
                </span>
                <span className="font-medium text-gray-800">
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount ({appliedCoupon.discountPercent}% off)</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2">
              <span>Total Payable</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full mt-6 bg-brand-600 hover:bg-brand-700 text-white font-medium py-2.5 rounded-md transition-colors"
          >
            Confirm & Place Order
          </button>

          <Link
            to="/cart"
            className="block text-center text-sm text-gray-500 mt-3 hover:underline"
          >
            &larr; Back to cart
          </Link>
        </div>
      </main>
    </div>
  );
}
