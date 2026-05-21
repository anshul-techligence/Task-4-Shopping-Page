# 🛍 Shopping Cart App

A product listing and shopping cart built with React. Uses Context + useReducer for state management — no external libraries.

Products are fetched from the [Fake Store API](https://fakestoreapi.com).

---

## Features

- Browse products fetched from Fake Store API
- Load more products (pagination via API limit)
- Add items to cart
- Update quantity or remove items from cart drawer
- Running cart total that updates instantly
- Checkout summary page with full order breakdown
- Product cards are memoized with `React.memo` to prevent unnecessary re-renders

---

## Tech Stack

- React 19
- Vite
- Context API + useReducer (no Redux, no Zustand)
- Fake Store API

---

## Project Structure

```
src/
├── context/
│   └── CartContext.jsx      # useReducer cart logic + CartProvider
├── hooks/
│   ├── useCart.js           # addItem, removeItem, updateQty, total
│   └── useProducts.js       # fetch products, load more, loading state
├── components/
│   ├── ProductCard.jsx      # React.memo — skips re-render on cart change
│   └── CartDrawer.jsx       # sidebar with qty controls + total
├── pages/
│   └── CheckoutPage.jsx     # order summary table
├── App.jsx                  # root component, page switching
├── main.jsx                 # entry point
└── index.css                # global styles
```

---

## Getting Started

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## How State Works

All cart state lives in a single `CartContext` powered by `useReducer`.

```
CartContext (useReducer)
    ├── ADD        → adds item or increments qty if already in cart
    ├── REMOVE     → removes item by id
    └── UPDATE_QTY → sets qty to a specific value
```

The `useCart` hook exposes `{ cart, addItem, removeItem, updateQty, total }` to any component — no prop drilling.

---

## Custom Hooks

| Hook | What it does |
|---|---|
| `useCart` | Reads cart state and exposes cart actions via context |
| `useProducts` | Fetches products from Fake Store API, manages loading/error/limit |

---

## Performance

`ProductCard` is wrapped in `React.memo`. When an item is added to the cart, only the cart drawer re-renders — the product grid does not. Verified using React DevTools Profiler.
