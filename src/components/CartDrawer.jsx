import {useCart} from "../hooks/useCart";


// this codeblock is for the shopping cart drawer component.

export default function CartDrawer({ onCheckout, onClose }) {
  const {cart,removeItem, updateQty, total } =useCart();

  return (
    <div style={styles.overlay}>
      <div style={styles.drawer}>
        <div style={styles.header}>
          <h2 style={{ margin: 0 }}>Cart</h2>
          <button onClick={onClose} style={styles.close}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p style={{ padding: 16 }}>Your cart is empty.</p>
        ) : (
          <>
            <div style={styles.items}>
              {cart.map((item) => (
                <div key={item.id} style={styles.item}>
                  <img src={item.image} alt={item.title} style={styles.img} />
                  <div style={styles.info}>
                    <p style={styles.name}>{item.title}</p>
                    <p style={styles.price}>${(item.price * item.qty).toFixed(2)}</p>
                    <div style={styles.controls}>
                      <button
                        onClick={() =>
                          item.qty === 1
                            ? removeItem(item.id)
                            : updateQty(item.id, item.qty - 1)
                        }
                        style={styles.qtyBtn}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        style={styles.qtyBtn}
                      >
                        +
                      </button>
                      <button onClick={() => removeItem(item.id)} style={styles.remove}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={styles.footer}>
              <strong>Total: ${total.toFixed(2)}</strong>
              <button onClick={onCheckout} style={styles.checkoutBtn}>
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles ={
  overlay: {
    position:"fixed",inset:0,background:"rgba(0,0,0,0.4)", zIndex: 100,
  },
  drawer:{
    position:"absolute",right: 0, top: 0, bottom: 0, width:360,
    background:"white", display: "flex",flexDirection: "column",
  },
  header: {
    display:"flex", justifyContent: "space-between",alignItems: "center",
    padding: "12px 16px", borderBottom:"1px solid whitesmoke",
  },

  close: { background: "none",border: "none", fontSize: 18, cursor: "pointer" },
  items: { flex: 1,overflowY:"auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 },
  item: { display:"flex", gap: 12 },
  img: { width: 60,height: 60, objectFit: "contain" },
  info: { flex: 1 },
  name: { fontSize: 12,margin: "0 0 4px"},
  price: { fontWeight:"bold", margin: "0 0 4px" },
  controls: { display: "flex", alignItems:"center", gap: 8 },
  qtyBtn: { width: 24, height: 24, cursor:"pointer" },
  remove: { fontSize: 11,color: "red", background: "none", border: "none", cursor: "pointer" },
  footer: {
    padding: 16,borderTop: "1px solid whitesmoke",
    display: "flex", justifyContent: "space-between",alignItems: "center",
  },
  checkoutBtn:{
    padding: "8px 16px", background:"orange", border: "none",
    borderRadius: 4, cursor:"pointer", fontWeight:"bold",
  },
};
