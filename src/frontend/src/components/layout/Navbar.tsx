import { LogOut, Moon, Search, ShoppingCart, Sun, User } from "lucide-react";
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { setSearchQuery } from "../../redux/slices/productSlice";
import { setDarkMode } from "../../redux/slices/uiSlice";
import type { AppDispatch, RootState } from "../../redux/store";

export default function Navbar() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const darkMode = useSelector((state: RootState) => state.ui.darkMode);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );
  const user = useSelector((state: RootState) => state.auth.user);
  const searchQuery = useSelector(
    (state: RootState) => state.products.searchQuery,
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems],
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate("/");
  }

  return (
    <header
      className="bg-gray-900 dark:bg-gray-950 sticky top-0 z-40 shadow-elevated"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex-shrink-0 text-white font-bold text-xl tracking-tight hover:text-primary transition-smooth"
          data-ocid="navbar.logo_link"
        >
          <span className="text-primary">Shop</span>Swift
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 flex max-w-2xl mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search products…"
            className="flex-1 px-4 py-2 bg-white text-gray-900 text-sm rounded-l-md outline-none border-2 border-transparent focus:border-primary min-w-0"
            data-ocid="navbar.search_input"
          />
          <button
            type="submit"
            className="bg-primary px-4 py-2 rounded-r-md hover:opacity-90 transition-smooth flex items-center gap-1 text-primary-foreground"
            data-ocid="navbar.search_button"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Dark mode */}
          <button
            type="button"
            onClick={() => dispatch(setDarkMode(!darkMode))}
            className="p-2 text-gray-300 hover:text-white transition-smooth rounded-md"
            aria-label="Toggle dark mode"
            data-ocid="navbar.darkmode_toggle"
          >
            {darkMode ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* Auth */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-sm hidden md:inline">
                <User className="w-4 h-4 inline mr-1" />
                {user?.name}
              </span>
              <button
                type="button"
                onClick={() => dispatch(logout())}
                className="p-2 text-gray-300 hover:text-white transition-smooth"
                aria-label="Logout"
                data-ocid="navbar.logout_button"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-sm text-gray-300 hover:text-white transition-smooth px-2 py-1 rounded"
              data-ocid="navbar.login_link"
            >
              Sign In
            </Link>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 text-gray-300 hover:text-white transition-smooth"
            aria-label="Cart"
            data-ocid="navbar.cart_link"
          >
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Category nav strip */}
      <div className="bg-gray-800 border-t border-gray-700 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex gap-6 py-1.5 text-sm text-gray-300 overflow-x-auto">
          {[
            "electronics",
            "jewelery",
            "men's clothing",
            "women's clothing",
          ].map((cat) => (
            <Link
              key={cat}
              to={`/?category=${encodeURIComponent(cat)}`}
              className="hover:text-white whitespace-nowrap transition-smooth capitalize"
              data-ocid="navbar.category_link"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
