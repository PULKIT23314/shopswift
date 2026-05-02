import { Link } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/helpers";

export default function CartPage() {
  const { items, totalPrice, clearCart } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" data-ocid="cart.page">
      <h1 className="text-2xl font-bold text-foreground mb-6">Shopping Cart</h1>

      {items.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 gap-4 text-center"
          data-ocid="cart.empty_state"
        >
          <span className="text-6xl">🛒</span>
          <h2 className="text-xl font-semibold text-foreground">
            Your cart is empty
          </h2>
          <p className="text-muted-foreground text-sm">
            Add some products to get started.
          </p>
          <Link
            to="/"
            className="mt-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
            data-ocid="cart.continue_shopping_link"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Items */}
          <div className="flex-1 space-y-4">
            {items.map((item, idx) => (
              <CartItem key={item.id} item={item} index={idx + 1} />
            ))}
            <button
              type="button"
              onClick={clearCart}
              className="text-sm text-destructive hover:underline font-medium mt-2"
              data-ocid="cart.clear_button"
            >
              Clear Cart
            </button>
          </div>

          {/* Summary */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-card border border-border rounded-lg p-5 space-y-4">
              <h2 className="font-bold text-lg text-foreground">
                Order Summary
              </h2>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>
                  Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span className="font-semibold text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <button
                type="button"
                className="w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
                data-ocid="cart.checkout_button"
              >
                Proceed to Checkout
              </button>
              <Link
                to="/"
                className="block text-center text-sm text-primary hover:underline"
                data-ocid="cart.continue_shopping_link"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
