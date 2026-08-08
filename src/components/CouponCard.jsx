import React from "react";

export default function CouponCard({ tier, subtotal, isApplied }) {
  const qualifies = subtotal >= tier.minAmount;

  return (
    <div
      className={`rounded-lg border-2 p-4 text-center transition-colors ${
        isApplied
          ? "border-brand-600 bg-brand-50"
          : qualifies
          ? "border-green-400 bg-green-50"
          : "border-gray-200 bg-gray-50 opacity-60"
      }`}
    >
      <p className="text-2xl font-bold text-brand-600">
        {tier.discountPercent}% OFF
      </p>
      <p className="text-xs text-gray-600 mt-1">
        On orders above ₹{tier.minAmount}
      </p>
      {isApplied && (
        <p className="text-xs font-semibold text-brand-700 mt-2">Applied ✓</p>
      )}
    </div>
  );
}
