import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

// Coupon tiers - highest qualifying tier is applied automatically when the
// user clicks "Apply Coupon". Feel free to move this to data/coupons.js
// if the list grows.
const COUPON_TIERS = [
  { code: "SAVE30", minAmount: 5000, discountPercent: 30 },
  { code: "SAVE20", minAmount: 3000, discountPercent: 20 },
  { code: "SAVE10", minAmount: 1000, discountPercent: 10 },
];

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // { id, name, price, image, category, qty }
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  function addToCart(product) {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }

  function updateQty(productId, qty) {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, qty } : item))
    );
  }

  function clearCart() {
    setItems([]);
    setAppliedCoupon(null);
  }

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const eligibleCoupon = useMemo(
    () => COUPON_TIERS.find((tier) => subtotal >= tier.minAmount) || null,
    [subtotal]
  );

  function applyCoupon() {
    if (eligibleCoupon) {
      setAppliedCoupon(eligibleCoupon);
      return true;
    }
    setAppliedCoupon(null);
    return false;
  }

  function removeCoupon() {
    setAppliedCoupon(null);
  }

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return Math.round((subtotal * appliedCoupon.discountPercent) / 100);
  }, [appliedCoupon, subtotal]);

  const total = subtotal - discountAmount;

  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    subtotal,
    discountAmount,
    total,
    totalItems,
    appliedCoupon,
    eligibleCoupon,
    applyCoupon,
    removeCoupon,
    COUPON_TIERS,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
