import { useContext } from "react";
import { CartContext} from "../context/CartContext";

export function useCart() {
  const { cart, dispatch } = useContext(CartContext);
// cart functions add , remove and update
  const addItem = (item) => dispatch({ type: "ADD", item });
  const removeItem = (id) => dispatch({ type: "REMOVE", id });
  const updateQty = (id, qty) => dispatch({ type: "UPDATE_QTY", id, qty });
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return { cart, addItem, removeItem, updateQty, total };
}
