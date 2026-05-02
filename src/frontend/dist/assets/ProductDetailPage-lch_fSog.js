import { n as useParams, u as useDispatch, r as reactExports, j as jsxRuntimeExports, m as LoadingSpinner, L as Link, e as addItem, f as showToastMessage } from "./index-BXrF1KbA.js";
import { b as getProduct, E as ErrorMessage } from "./api-DEftu-ZO.js";
import { f as formatPrice } from "./helpers-Cc9PhZLO.js";
function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState(null);
  const [qty, setQty] = reactExports.useState(1);
  reactExports.useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    getProduct(Number(id)).then((p) => setProduct(p)).catch(() => setError("Failed to load product.")).finally(() => setLoading(false));
  }, [id]);
  function handleAddToCart() {
    if (!product) return;
    for (let i = 0; i < qty; i++) {
      dispatch(
        addItem({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image
        })
      );
    }
    dispatch(
      showToastMessage({
        message: `${qty} item(s) added to cart!`,
        type: "success"
      })
    );
  }
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {});
  if (error)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorMessage, { message: error, onRetry: () => window.location.reload() });
  if (!product) return null;
  const stars = Math.round(product.rating.rate);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 py-8",
      "data-ocid": "product_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/",
            className: "text-primary text-sm hover:underline mb-6 inline-block",
            "data-ocid": "product_detail.back_link",
            children: "← Back to products"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 md:p-10 flex flex-col md:flex-row gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center bg-muted/30 rounded-lg p-8 md:w-80 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.image,
              alt: product.title,
              className: "max-h-64 max-w-full object-contain"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest text-primary", children: product.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground leading-snug", children: product.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: [1, 2, 3, 4, 5].map((pos) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-lg ${pos <= stars ? "text-yellow-400" : "text-muted-foreground"}`,
                  children: "★"
                },
                pos
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                product.rating.rate,
                " (",
                product.rating.count,
                " reviews)"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-foreground", children: formatPrice(product.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: product.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-md overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQty((q) => Math.max(1, q - 1)),
                    className: "px-3 py-2 hover:bg-muted text-foreground transition-smooth font-medium",
                    "data-ocid": "product_detail.decrease_button",
                    children: "−"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-4 py-2 text-sm font-semibold text-foreground border-x border-border", children: qty }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setQty((q) => q + 1),
                    className: "px-3 py-2 hover:bg-muted text-foreground transition-smooth font-medium",
                    "data-ocid": "product_detail.increase_button",
                    children: "+"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleAddToCart,
                  className: "flex-1 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth",
                  "data-ocid": "product_detail.add_to_cart_button",
                  children: "Add to Cart"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  ProductDetailPage as default
};
