import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  clearCart,
  removeItem,
  updateQuantity,
} from "../redux/slices/cartSlice";
import type { CartItem } from "../redux/slices/cartSlice";
import type { AppDispatch, RootState } from "../redux/store";

export function useCart() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.cart.items);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return {
    items,
    totalItems,
    totalPrice,
    addItem: (item: Omit<CartItem, "quantity">) => dispatch(addItem(item)),
    removeItem: (id: number) => dispatch(removeItem(id)),
    updateQuantity: (id: number, quantity: number) =>
      dispatch(updateQuantity({ id, quantity })),
    clearCart: () => dispatch(clearCart()),
  };
}
