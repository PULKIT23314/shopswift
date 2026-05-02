import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/common/ErrorMessage";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { addItem } from "../redux/slices/cartSlice";
import type { Product } from "../redux/slices/productSlice";
import { showToastMessage } from "../redux/slices/uiSlice";
import type { AppDispatch } from "../redux/store";
import { getProduct } from "../services/api";
import { formatPrice } from "../utils/helpers";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    getProduct(Number(id))
      .then((p) => setProduct(p))
      .catch(() => setError("Failed to load product."))
      .finally(() => setLoading(false));
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    for (let i = 0; i < qty; i++) {
      dispatch(
        addItem({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
        }),
      );
    }
    dispatch(
      showToastMessage({
        message: `${qty} item(s) added to cart!`,
        type: "success",
      }),
    );
  }

  if (loading) return <LoadingSpinner />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!product) return null;

  const stars = Math.round(product.rating.rate);

  return (
    <div
      className="max-w-5xl mx-auto px-4 py-8"
      data-ocid="product_detail.page"
    >
      <Link
        to="/"
        className="text-primary text-sm hover:underline mb-6 inline-block"
        data-ocid="product_detail.back_link"
      >
        ← Back to products
      </Link>

      <div className="bg-card border border-border rounded-xl p-6 md:p-10 flex flex-col md:flex-row gap-8">
        {/* Image */}
        <div className="flex items-center justify-center bg-muted/30 rounded-lg p-8 md:w-80 flex-shrink-0">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-64 max-w-full object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-foreground leading-snug">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((pos) => (
                <span
                  key={pos}
                  className={`text-lg ${
                    pos <= stars ? "text-yellow-400" : "text-muted-foreground"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          <p className="text-3xl font-bold text-foreground">
            {formatPrice(product.price)}
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          {/* Qty + CTA */}
          <div className="flex items-center gap-4 mt-auto">
            <div className="flex items-center border border-border rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:bg-muted text-foreground transition-smooth font-medium"
                data-ocid="product_detail.decrease_button"
              >
                −
              </button>
              <span className="px-4 py-2 text-sm font-semibold text-foreground border-x border-border">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2 hover:bg-muted text-foreground transition-smooth font-medium"
                data-ocid="product_detail.increase_button"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover:opacity-90 transition-smooth"
              data-ocid="product_detail.add_to_cart_button"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
