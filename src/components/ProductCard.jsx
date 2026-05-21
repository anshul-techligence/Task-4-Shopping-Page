import { memo } from "react";
import { useCart } from "../hooks/useCart";
// this is the code for product card component
const ProductCard = memo(function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.title} style={styles.img} />
      <p style={styles.title}>{product.title}</p>
      <p style={styles.price}>${product.price.toFixed(2)}</p>
      <button onClick={() => addItem(product)} style={styles.btn}>
        Add to Cart
      </button>
    </div>
  );
});

const styles = {
  card: {
    border: "1px solid gainsboro",
    borderRadius: 8,
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    background: "white",
  },
  img: { width: "100%", height: 180, objectFit: "contain" },
  title: { fontSize: 13, flexGrow: 1, margin: 0 },
  price: { fontWeight: "bold", margin: 0 },
  btn: {
    padding: "8px 0",
    background: "orange",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default ProductCard;
