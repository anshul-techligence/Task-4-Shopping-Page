import {useState} from "react";
import {CartProvider} from "./context/CartContext";
import {useProducts } from "./hooks/useProducts";
import {useCart} from "./hooks/useCart";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import CheckoutPage from "./pages/CheckoutPage";

// this code is the root react
// handles pages rendering / shoping / cart / and checkout.

function ProductsPage({ onCartOpen }) {
  const { products, loading, error } = useProducts();
  const { cart } = useCart();
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);

  if (loading) return <p style={{ padding:24}}>Loading products…</p>;
  if (error) return <p style={{ padding:24}}>Failed to load products.</p>;

  return (
    <div>
      <header style={styles.header}>
        <h1 style={{ margin: 0, fontSize: 20 }}>Shop</h1>
        <button onClick={onCartOpen} style={styles.cartBtn}>
          Cart {itemCount > 0 && <span style={styles.badge}>{itemCount}</span>}
        </button>
      </header>
      <div style={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

function AppInner() {
  const [cartOpen, setCartOpen] = useState(false);
  const [page, setPage] = useState("shop"); // "shop" | "checkout"

  if (page === "checkout") {
    return <CheckoutPage onBack={() => setPage("shop")} />;
  }

  return (
    <>
      <ProductsPage onCartOpen={() => setCartOpen(true)} />
      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
          onCheckout={() => { setCartOpen(false); setPage("checkout"); }}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}

const styles = {
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 24px", background: "darkslategray", color: "white", position: "sticky", top: 0, zIndex: 10,
  },
  cartBtn: {
    padding: "8px 16px", background: "orange", border: "none",
    borderRadius: 4, cursor: "pointer", fontWeight: "bold", fontSize: 14,
  },
  badge: {
    background: "crimson", color: "white", borderRadius: "50%",
    padding: "1px 6px", fontSize: 12, marginLeft: 6,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 16,
    padding: 24,
    background: "whitesmoke",
    minHeight: "calc(100vh - 52px)",
  },
};
