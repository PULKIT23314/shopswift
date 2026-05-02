import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import ErrorMessage from "../components/common/ErrorMessage";
import LoadingSpinner from "../components/common/LoadingSpinner";
import FilterSidebar from "../components/product/FilterSidebar";
import Pagination from "../components/product/Pagination";
import ProductCard from "../components/product/ProductCard";
import { useProducts } from "../hooks/useProducts";
import { setSelectedCategory } from "../redux/slices/productSlice";
import type { AppDispatch } from "../redux/store";

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const { products, allFiltered, totalPages, currentPage, loading, error } =
    useProducts();

  const categoryParam = searchParams.get("category");
  useEffect(() => {
    if (categoryParam) dispatch(setSelectedCategory(categoryParam));
  }, [categoryParam, dispatch]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" data-ocid="home.page">
      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar />
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Mobile filter */}
          <div className="lg:hidden mb-4">
            <FilterSidebar />
          </div>

          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-foreground">
              {allFiltered.length} Product{allFiltered.length !== 1 && "s"}
            </h1>
          </div>

          {loading && <LoadingSpinner />}
          {error && !loading && <ErrorMessage message={error} />}

          {!loading && !error && products.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-16 text-center gap-3"
              data-ocid="home.empty_state"
            >
              <span className="text-5xl">🔍</span>
              <p className="text-lg font-semibold text-foreground">
                No products found
              </p>
              <p className="text-muted-foreground text-sm">
                Try adjusting your search or filters.
              </p>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                data-ocid="home.product_list"
              >
                {products.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={idx + 1}
                  />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
