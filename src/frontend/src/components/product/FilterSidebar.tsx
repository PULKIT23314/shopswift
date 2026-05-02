import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  type SortOption,
  setCurrentPage,
  setPriceRange,
  setSelectedCategory,
  setSortBy,
} from "../../redux/slices/productSlice";
import type { AppDispatch, RootState } from "../../redux/store";

export default function FilterSidebar() {
  const dispatch = useDispatch<AppDispatch>();
  const { categories, selectedCategory, sortBy, priceRange } = useSelector(
    (state: RootState) => state.products,
  );
  const [minInput, setMinInput] = useState(String(priceRange.min));
  const [maxInput, setMaxInput] = useState(
    priceRange.max === 10000 ? "" : String(priceRange.max),
  );

  function applyPrice() {
    const min = Number(minInput) || 0;
    const max = Number(maxInput) || 10000;
    dispatch(setPriceRange({ min, max }));
  }

  function clearFilters() {
    dispatch(setSelectedCategory(""));
    dispatch(setPriceRange({ min: 0, max: 10000 }));
    dispatch(setSortBy("default"));
    dispatch(setCurrentPage(1));
    setMinInput("0");
    setMaxInput("");
  }

  return (
    <aside
      className="w-full bg-card border border-border rounded-lg p-4 space-y-5"
      data-ocid="filter.panel"
    >
      <div>
        <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">
          Category
        </h3>
        <select
          value={selectedCategory}
          onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
          className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="filter.category_select"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">
          Price Range
        </h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minInput}
            onChange={(e) => setMinInput(e.target.value)}
            onBlur={applyPrice}
            className="w-full bg-background border border-input rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="filter.min_price_input"
          />
          <span className="text-muted-foreground text-sm">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxInput}
            onChange={(e) => setMaxInput(e.target.value)}
            onBlur={applyPrice}
            className="w-full bg-background border border-input rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="filter.max_price_input"
          />
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">
          Sort By
        </h3>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value as SortOption))}
          className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          data-ocid="filter.sort_select"
        >
          <option value="default">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Best Rated</option>
        </select>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="w-full py-2 border border-border rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
        data-ocid="filter.clear_button"
      >
        Clear Filters
      </button>
    </aside>
  );
}
