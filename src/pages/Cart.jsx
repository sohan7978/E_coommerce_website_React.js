import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import CartItemRow from "../components/CartItemRow.jsx";
import CouponCard from "../components/CouponCard.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const {
    items,
    updateQty,
    removeFromCart,
    subtotal,
    discountAmount,
    total,
    appliedCoupon,
    eligibleCoupon,
    applyCoupon,
    removeCoupon,
    COUPON_TIERS,
  } = useCart();
  const navigate = useNavigate();

  function handleApplyCoupon() {
    const applied = applyCoupon();
    if (!applied) {
      alert("Add more items to unlock a coupon (min ₹1000).");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h2>

        {items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <p className="text-gray-600 mb-4">Your cart is empty.</p>
            <Link
              to="/shop"
              className="text-brand-600 font-medium hover:underline"
            >
              Continue shopping &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQty={updateQty}
                  onRemove={removeFromCart}
                />
              ))}
            </div>

            {/* Summary + coupons */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-5">
                <h3 className="font-semibold text-gray-800 mb-4">
                  Available Coupons
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {COUPON_TIERS.slice()
                    .reverse()
                    .map((tier) => (
                      <CouponCard
                        key={tier.code}
                        tier={tier}
                        subtotal={subtotal}
                        isApplied={appliedCoupon?.code === tier.code}
                      />
                    ))}
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleApplyCoupon}
                    disabled={!eligibleCoupon}
                    className="flex-1 bg-brand-600 disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-brand-700 text-white text-sm font-medium py-2 rounded-md transition-colors"
                  >
                    {appliedCoupon
                      ? `Reapply ${eligibleCoupon?.discountPercent ?? ""}% Coupon`
                      : "Apply Best Coupon"}
                  </button>
                  {appliedCoupon && (
                    <button
                      onClick={removeCoupon}
                      className="px-3 py-2 rounded-md text-sm font-medium text-red-500 border border-red-200 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-5 space-y-2">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Order Summary
                </h3>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Coupon ({appliedCoupon.discountPercent}%)</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-gray-800 border-t pt-2 mt-2">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full mt-3 bg-gray-900 hover:bg-black text-white font-medium py-2 rounded-md transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
