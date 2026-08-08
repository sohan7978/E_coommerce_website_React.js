import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import CategoryList from "./pages/CategoryList.jsx";
import CategoryProducts from "./pages/CategoryProducts.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      {/* Public route */}
      <Route path="/" element={<Login />} />

      {/* Protected routes - require login */}
      <Route element={<ProtectedRoute />}>
        {/* Parent route "/shop" renders Home layout (Navbar + Outlet) */}
        <Route path="/shop" element={<Home />}>
          {/* Nested/index route -> /shop */}
          <Route index element={<CategoryList />} />
          {/* Nested route -> /shop/men, /shop/women, /shop/kids */}
          <Route path=":category" element={<CategoryProducts />} />
        </Route>

        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
