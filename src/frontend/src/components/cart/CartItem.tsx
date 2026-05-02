import { useCart } from "../../hooks/useCart";
import type { CartItem as CartItemType } from "../../redux/slices/cartSlice";
import { formatPrice } from "../../utils/helpers";

interface CartItemProps {
  item: CartItemType;
  index: number;
}

export default function CartItem({ item, index }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div
      className="flex items-start gap-4 bg-card border border-border rounded-lg p-4"
      data-ocid={`cart.item.${index}`}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-20 h-20 object-contain rounded-md bg-muted/30 p-1 flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-medium text-foreground leading-snug line-clamp-2">
          {item.title}
        </h3>
        <p className="text-lg font-bold text-foreground mt-1">
          {formatPrice(item.price)}
        </p>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center border border-border rounded-md overflow-hidden">
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-3 py-1 text-foreground hover:bg-muted transition-smooth font-medium"
              data-ocid={`cart.decrease_button.${index}`}
            >
              −
            </button>
            <span
              className="px-4 py-1 text-sm font-semibold text-foreground border-x border-border"
              data-ocid={`cart.quantity.${index}`}
            >
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-3 py-1 text-foreground hover:bg-muted transition-smooth font-medium"
              data-ocid={`cart.increase_button.${index}`}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="text-sm text-destructive hover:underline font-medium"
            data-ocid={`cart.delete_button.${index}`}
          >
            Remove
          </button>
        </div>
      </div>
      <p className="text-base font-bold text-foreground flex-shrink-0">
        {formatPrice(item.price * item.quantity)}
      </p>
    </div>
  );
}
