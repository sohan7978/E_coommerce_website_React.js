# ShopKart — React E-commerce App

A component-based e-commerce demo built with **React**, **React Router (nested routes)**,
**Context API**, and **Tailwind CSS**.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed localhost URL. Login with:

- **ID:** `abcd`
- **Password:** `1234`

## Architecture

```
src/
├── context/
│   ├── AuthContext.jsx     # login/logout state, credential check
│   └── CartContext.jsx     # cart items, totals, coupon logic
├── data/
│   └── products.js         # category + product catalog (mock "API")
├── components/              # reusable, prop-driven presentational pieces
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx  # route guard using <Outlet/>
│   ├── CategoryCard.jsx
│   ├── ProductCard.jsx
│   ├── CartItemRow.jsx
│   └── CouponCard.jsx
├── pages/                   # route-level components
│   ├── Login.jsx            # "/"
│   ├── Home.jsx              # "/shop"  -> layout (Navbar + <Outlet/>)
│   ├── CategoryList.jsx      # "/shop" index route (nested)
│   ├── CategoryProducts.jsx  # "/shop/:category" nested route
│   ├── Cart.jsx               # "/cart"
│   └── Checkout.jsx           # "/checkout"
├── App.jsx                  # <Routes> tree, incl. nested routes
└── main.jsx                 # BrowserRouter + context providers
```

### Routing

```
/                -> Login (public)
/shop            -> Home (protected layout, renders <Outlet/>)
  index          -> CategoryList  (men / women / kids)
  /shop/:category-> CategoryProducts (nested route, reads useParams)
/cart            -> Cart (protected)
/checkout        -> Checkout (protected)
```

`ProtectedRoute` wraps the private routes and redirects to `/` (login) if
`isAuthenticated` is false, using `<Navigate>` and a nested `<Outlet/>`.

### State management

- **AuthContext** — holds `isAuthenticated`, exposes `login(id, password)` /
  `logout()`. Session persists via `sessionStorage`.
- **CartContext** — holds cart `items` and exposes `addToCart`,
  `removeFromCart`, `updateQty`, `clearCart`, and derived values
  (`subtotal`, `discountAmount`, `total`, `totalItems`).

### Coupon rules (applied automatically to the best matching tier)

| Subtotal        | Discount |
|------------------|----------|
| ≥ ₹1000          | 10% off  |
| ≥ ₹3000          | 20% off  |
| ≥ ₹5000          | 30% off  |

Click **Apply Best Coupon** on the Cart page — the highest tier the current
subtotal qualifies for is applied, and the total updates instantly. Proceed
to **Checkout** to see the final itemized bill.

## Tech stack

- React 18 + Vite
- react-router-dom v6 (nested routes, `<Outlet/>`, `useParams`)
- Tailwind CSS
- Context API (no external state library needed)
