import { memo } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addItem } from "../../redux/slices/cartSlice";
import type { Product } from "../../redux/slices/productSlice";
import { showToastMessage } from "../../redux/slices/uiSlice";
import type { AppDispatch } from "../../redux/store";
import { formatPrice, truncateText } from "../../utils/helpers";

interface ProductCardProps {
  product: Product;
  index: number;
}

function ProductCard({ product, index }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    dispatch(
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }),
    );
    dispatch(showToastMessage({ message: "Added to cart!", type: "success" }));
  }

  const stars = Math.round(product.rating.rate);

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-card border border-border rounded-lg overflow-hidden flex flex-col shadow-card hover:shadow-hover transition-smooth"
      data-ocid={`product.item.${index}`}
    >
      <div className="relative bg-muted/30 flex items-center justify-center p-4 h-48">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-smooth"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="text-sm font-medium text-foreground leading-snug">
          {truncateText(product.title, 55)}
        </h3>
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          {[1, 2, 3, 4, 5].map((pos) => (
            <span
              key={pos}
              className={
                pos <= stars ? "text-yellow-400" : "text-muted-foreground"
              }
            >
              ★
            </span>
          ))}
          <span className="text-muted-foreground text-xs ml-1">
            ({product.rating.count})
          </span>
        </div>
        <p className="text-xl font-bold text-foreground mt-auto">
          {formatPrice(product.price)}
        </p>
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full mt-1 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 transition-smooth"
          data-ocid={`product.add_button.${index}`}
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
}

export default memo(ProductCard);
