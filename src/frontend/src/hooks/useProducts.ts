import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setCategories,
  setError,
  setLoading,
  setProducts,
} from "../redux/slices/productSlice";
import type { AppDispatch, RootState } from "../redux/store";
import { getCategories, getProducts } from "../services/api";

export function useProducts() {
  const dispatch = useDispatch<AppDispatch>();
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
    sortBy,
  } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    async function fetchData() {
      dispatch(setLoading(true));
      try {
        const [products, cats] = await Promise.all([
          getProducts(),
          getCategories(),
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
    startIndex + itemsPerPage,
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
    sortBy,
  };
}
