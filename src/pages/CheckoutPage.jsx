import { useCart } from "../hooks/useCart";

export default function CheckoutPage({ onBack }) {
  const {cart,total } = useCart();


// rendering cart details like itenm name , quantity and rate on checkout page through useCart

  return (
    <div style={styles.page}>
      <h2>Order Summary</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>Qty</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td style={styles.td}>{item.title}</td>
                <td style={styles.td}>{item.qty}</td>
                <td style={styles.td}>${item.price.toFixed(2)}</td>
                <td style={styles.td}>${(item.price * item.qty).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} style={{ ...styles.td, textAlign: "right", fontWeight: "bold" }}>
                Total
              </td>
              <td style={{ ...styles.td, fontWeight: "bold" }}>${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      )}
      <button onClick={onBack} style={styles.btn}>← Back to Shop</button>
    </div>
  );
}

const styles = {
  page: { maxWidth: 700, margin: "40px auto", padding: "0 16px" },
  table: { width: "100%", borderCollapse: "collapse", marginBottom: 24 },
  th: { borderBottom: "2px solid gainsboro", padding: "8px 12px", textAlign: "left" },
  td: { borderBottom: "1px solid whitesmoke", padding: "8px 12px" },
  btn: {
    padding: "8px 16px", background: "orange", border: "none",
    borderRadius: 4, cursor: "pointer", fontWeight: "bold",
  },
};
