import { u as useDispatch, a as useSelector, r as reactExports, j as jsxRuntimeExports, s as setSelectedCategory, b as setSortBy, c as setPriceRange, d as setCurrentPage, L as Link, e as addItem, f as showToastMessage, g as setLoading, h as setProducts, i as setCategories, k as setError, l as useSearchParams, m as LoadingSpinner } from "./index-BXrF1KbA.js";
import { g as getProducts, a as getCategories, E as ErrorMessage } from "./api-DEftu-ZO.js";
import { t as truncateText, f as formatPrice } from "./helpers-Cc9PhZLO.js";
function FilterSidebar() {
  const dispatch = useDispatch();
  const { categories, selectedCategory, sortBy, priceRange } = useSelector(
    (state) => state.products
  );
  const [minInput, setMinInput] = reactExports.useState(String(priceRange.min));
  const [maxInput, setMaxInput] = reactExports.useState(
    priceRange.max === 1e4 ? "" : String(priceRange.max)
  );
  function applyPrice() {
    const min = Number(minInput) || 0;
    const max = Number(maxInput) || 1e4;
    dispatch(setPriceRange({ min, max }));
  }
  function clearFilters() {
    dispatch(setSelectedCategory(""));
    dispatch(setPriceRange({ min: 0, max: 1e4 }));
    dispatch(setSortBy("default"));
    dispatch(setCurrentPage(1));
    setMinInput("0");
    setMaxInput("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "aside",
    {
      className: "w-full bg-card border border-border rounded-lg p-4 space-y-5",
      "data-ocid": "filter.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-2 text-sm uppercase tracking-wide", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: selectedCategory,
              onChange: (e) => dispatch(setSelectedCategory(e.target.value)),
              className: "w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              "data-ocid": "filter.category_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Categories" }),
                categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat, children: cat.charAt(0).toUpperCase() + cat.slice(1) }, cat))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-2 text-sm uppercase tracking-wide", children: "Price Range" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                placeholder: "Min",
                value: minInput,
                onChange: (e) => setMinInput(e.target.value),
                onBlur: applyPrice,
                className: "w-full bg-background border border-input rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "filter.min_price_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "–" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "number",
                placeholder: "Max",
                value: maxInput,
                onChange: (e) => setMaxInput(e.target.value),
                onBlur: applyPrice,
                className: "w-full bg-background border border-input rounded-md px-2 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                "data-ocid": "filter.max_price_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-2 text-sm uppercase tracking-wide", children: "Sort By" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              value: sortBy,
              onChange: (e) => dispatch(setSortBy(e.target.value)),
              className: "w-full bg-background border border-input rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              "data-ocid": "filter.sort_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "default", children: "Featured" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-asc", children: "Price: Low to High" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "price-desc", children: "Price: High to Low" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "rating", children: "Best Rated" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: clearFilters,
            className: "w-full py-2 border border-border rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
            "data-ocid": "filter.clear_button",
            children: "Clear Filters"
          }
        )
      ]
    }
  );
}
function Pagination({
  currentPage,
  totalPages
}) {
  const dispatch = useDispatch();
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visiblePages = pages.filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1
  );
  const withEllipsis = [];
  visiblePages.forEach((p, i) => {
    if (i > 0 && p - visiblePages[i - 1] > 1) {
      withEllipsis.push("...");
    }
    withEllipsis.push(p);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-center gap-1 mt-8",
      "data-ocid": "pagination",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: currentPage === 1,
            onClick: () => dispatch(setCurrentPage(currentPage - 1)),
            className: "px-3 py-2 rounded-md text-sm font-medium border border-border text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-smooth",
            "data-ocid": "pagination_prev",
            children: "← Prev"
          }
        ),
        withEllipsis.map(
          (p, _i) => p === "..." ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "px-2 py-2 text-muted-foreground text-sm",
              children: "…"
            },
            `ellipsis-before-${typeof withEllipsis[_i + 1] === "number" ? withEllipsis[_i + 1] : "end"}`
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => dispatch(setCurrentPage(p)),
              className: `px-3 py-2 rounded-md text-sm font-medium border transition-smooth ${currentPage === p ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:bg-muted"}`,
              "data-ocid": `pagination.page.${p}`,
              children: p
            },
            p
          )
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            disabled: currentPage === totalPages,
            onClick: () => dispatch(setCurrentPage(currentPage + 1)),
            className: "px-3 py-2 rounded-md text-sm font-medium border border-border text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-smooth",
            "data-ocid": "pagination_next",
            children: "Next →"
          }
        )
      ]
    }
  );
}
function ProductCard({ product, index }) {
  const dispatch = useDispatch();
  function handleAddToCart(e) {
    e.preventDefault();
    dispatch(
      addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image
      })
    );
    dispatch(showToastMessage({ message: "Added to cart!", type: "success" }));
  }
  const stars = Math.round(product.rating.rate);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: `/product/${product.id}`,
      className: "group bg-card border border-border rounded-lg overflow-hidden flex flex-col shadow-card hover:shadow-hover transition-smooth",
      "data-ocid": `product.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative bg-muted/30 flex items-center justify-center p-4 h-48", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: product.image,
            alt: product.title,
            className: "max-h-full max-w-full object-contain group-hover:scale-105 transition-smooth",
            loading: "lazy"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col flex-1 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-medium text-foreground leading-snug", children: truncateText(product.title, 55) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-yellow-500 text-sm", children: [
            [1, 2, 3, 4, 5].map((pos) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: pos <= stars ? "text-yellow-400" : "text-muted-foreground",
                children: "★"
              },
              pos
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs ml-1", children: [
              "(",
              product.rating.count,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground mt-auto", children: formatPrice(product.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleAddToCart,
              className: "w-full mt-1 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 transition-smooth",
              "data-ocid": `product.add_button.${index}`,
              children: "Add to Cart"
            }
          )
        ] })
      ]
    }
  );
}
const ProductCard$1 = reactExports.memo(ProductCard);
function useProducts() {
  const dispatch = useDispatch();
  const {
    filteredProducts,
    currentPage,
    itemsPerPage,
    loading,
    error,
    categories,
    selectedCategory,
    searchQuery,
    priceRange,
    sortBy
  } = useSelector((state) => state.products);
  reactExports.useEffect(() => {
    async function fetchData() {
      dispatch(setLoading(true));
      try {
        const [products, cats] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        dispatch(setProducts(products));
        dispatch(setCategories(cats));
      } catch (err) {
        dispatch(setError("Failed to load products. Please try again."));
        console.error(err);
      } finally {
        dispatch(setLoading(false));
      }
    }
    fetchData();
  }, [dispatch]);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  return {
    products: paginatedProducts,
    allFiltered: filteredProducts,
    totalPages,
    currentPage,
    loading,
    error,
    categories,
    selectedCategory,
    searchQuery,
    priceRange,
    sortBy
  };
}
function HomePage() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const { products, allFiltered, totalPages, currentPage, loading, error } = useProducts();
  const categoryParam = searchParams.get("category");
  reactExports.useEffect(() => {
    if (categoryParam) dispatch(setSelectedCategory(categoryParam));
  }, [categoryParam, dispatch]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 py-6", "data-ocid": "home.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-64 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSidebar, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterSidebar, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground", children: [
        allFiltered.length,
        " Product",
        allFiltered.length !== 1 && "s"
      ] }) }),
      loading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}),
      error && !loading && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorMessage, { message: error }),
      !loading && !error && products.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 text-center gap-3",
          "data-ocid": "home.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "🔍" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: "No products found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try adjusting your search or filters." })
          ]
        }
      ),
      !loading && !error && products.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "home.product_list",
            children: products.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProductCard$1,
              {
                product,
                index: idx + 1
              },
              product.id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Pagination, { currentPage, totalPages })
      ] })
    ] })
  ] }) });
}
export {
  HomePage as default
};
