import { u as useDispatch, a as useSelector, o as clearCart, p as updateQuantity, q as removeItem, e as addItem, j as jsxRuntimeExports, L as Link } from "./index-BXrF1KbA.js";
import { f as formatPrice } from "./helpers-Cc9PhZLO.js";
function useCart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    items,
    totalItems,
    totalPrice,
    addItem: (item) => dispatch(addItem(item)),
    removeItem: (id) => dispatch(removeItem(id)),
    updateQuantity: (id, quantity) => dispatch(updateQuantity({ id, quantity })),
    clearCart: () => dispatch(clearCart())
  };
}
function CartItem({ item, index }) {
  const { updateQuantity: updateQuantity2, removeItem: removeItem2 } = useCart();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-4 bg-card border border-border rounded-lg p-4",
      "data-ocid": `cart.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: item.image,
            alt: item.title,
            className: "w-20 h-20 object-contain rounded-md bg-muted/30 p-1 flex-shrink-0"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-foreground leading-snug line-clamp-2", children: item.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-foreground mt-1", children: formatPrice(item.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-md overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => updateQuantity2(item.id, item.quantity - 1),
                  className: "px-3 py-1 text-foreground hover:bg-muted transition-smooth font-medium",
                  "data-ocid": `cart.decrease_button.${index}`,
                  children: "−"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "px-4 py-1 text-sm font-semibold text-foreground border-x border-border",
                  "data-ocid": `cart.quantity.${index}`,
                  children: item.quantity
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => updateQuantity2(item.id, item.quantity + 1),
                  className: "px-3 py-1 text-foreground hover:bg-muted transition-smooth font-medium",
                  "data-ocid": `cart.increase_button.${index}`,
                  children: "+"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeItem2(item.id),
                className: "text-sm text-destructive hover:underline font-medium",
                "data-ocid": `cart.delete_button.${index}`,
                children: "Remove"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground flex-shrink-0", children: formatPrice(item.price * item.quantity) })
      ]
    }
  );
}
function CartPage() {
  const { items, totalPrice, clearCart: clearCart2 } = useCart();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-8", "data-ocid": "cart.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground mb-6", children: "Shopping Cart" }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 gap-4 text-center",
        "data-ocid": "cart.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl", children: "🛒" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-foreground", children: "Your cart is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Add some products to get started." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "mt-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth",
              "data-ocid": "cart.continue_shopping_link",
              children: "Continue Shopping"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4", children: [
        items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(CartItem, { item, index: idx + 1 }, item.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: clearCart2,
            className: "text-sm text-destructive hover:underline font-medium mt-2",
            "data-ocid": "cart.clear_button",
            children: "Clear Cart"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:w-72 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-bold text-lg text-foreground", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Subtotal (",
            items.reduce((s, i) => s + i.quantity, 0),
            " items)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatPrice(totalPrice) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 font-medium", children: "FREE" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 flex justify-between font-bold text-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(totalPrice) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full py-3 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth",
            "data-ocid": "cart.checkout_button",
            children: "Proceed to Checkout"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/",
            className: "block text-center text-sm text-primary hover:underline",
            "data-ocid": "cart.continue_shopping_link",
            children: "Continue Shopping"
          }
        )
      ] }) })
    ] })
  ] });
}
export {
  CartPage as default
};
