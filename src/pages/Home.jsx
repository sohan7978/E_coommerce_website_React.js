import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

// This is the parent/layout route for the shopping experience.
// Its nested (child) routes render inside <Outlet /> below:
//   /shop            -> CategoryList (index route)
//   /shop/:category  -> CategoryProducts (nested route)
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
