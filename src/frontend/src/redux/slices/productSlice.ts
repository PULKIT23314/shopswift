import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

export type SortOption = "default" | "price-asc" | "price-desc" | "rating";

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  categories: string[];
  selectedCategory: string;
  searchQuery: string;
  priceRange: { min: number; max: number };
  sortBy: SortOption;
  currentPage: number;
  itemsPerPage: number;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  filteredProducts: [],
  categories: [],
  selectedCategory: "",
  searchQuery: "",
  priceRange: { min: 0, max: 10000 },
  sortBy: "default",
  currentPage: 1,
  itemsPerPage: 12,
  loading: false,
  error: null,
};

function applyFilters(state: ProductState): Product[] {
  let result = [...state.products];

  if (state.selectedCategory) {
    result = result.filter((p) => p.category === state.selectedCategory);
  }

  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }

  result = result.filter(
    (p) => p.price >= state.priceRange.min && p.price <= state.priceRange.max,
  );

  if (state.sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
  else if (state.sortBy === "price-desc")
    result.sort((a, b) => b.price - a.price);
  else if (state.sortBy === "rating")
    result.sort((a, b) => b.rating.rate - a.rating.rate);

  return result;
}

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.products = action.payload;
      state.filteredProducts = applyFilters(state);
    },
    setCategories(state, action: PayloadAction<string[]>) {
      state.categories = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
      state.filteredProducts = applyFilters(state);
    },
    setSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
      state.filteredProducts = applyFilters(state);
    },
    setPriceRange(state, action: PayloadAction<{ min: number; max: number }>) {
      state.priceRange = action.payload;
      state.currentPage = 1;
      state.filteredProducts = applyFilters(state);
    },
    setSortBy(state, action: PayloadAction<SortOption>) {
      state.sortBy = action.payload;
      state.currentPage = 1;
      state.filteredProducts = applyFilters(state);
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    filterProducts(state) {
      state.filteredProducts = applyFilters(state);
    },
  },
});

export const {
  setProducts,
  setCategories,
  setSearchQuery,
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  setCurrentPage,
  setLoading,
  setError,
  filterProducts,
} = productSlice.actions;
export default productSlice.reducer;
