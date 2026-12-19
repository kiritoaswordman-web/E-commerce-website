// App.jsx defines the overall layout (Navbar + active Page + Footer)
// and maps every URL path to the right page component using React Router.
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import { useShop } from "./context/useShop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedIcon from "./components/AnimatedIcon";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import AuthPage from "./pages/AuthPage";
import WishlistPage from "./pages/WishlistPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import "./App.css";

// Helper component: whenever the URL changes (e.g., clicking a product or link),
// automatically scroll the browser window back to the top of the page.
function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, search]);
  return null; // Does not render any visible HTML
}

// Helper component: shows a small pop-up notification in the bottom-right corner
// whenever an item is added to the cart or wishlist.
function ToastBanner() {
  const { toast } = useShop();
  if (!toast) return null; // Hide when there is no active message

  return (
    <div className="shop_toast" role="status" aria-live="polite">
      <AnimatedIcon
        name="CheckCircle2"
        animation="check-pop"
        size={18}
        className="toast_icon"
      />
      <span>{toast}</span>
    </div>
  );
}

// AppShell controls the persistent page frame (Navbar, current Route, Footer).
function AppShell() {
  // useLocation() tells us which URL path the user is currently visiting.
  const { pathname } = useLocation();

  // Hide the Footer on /login and /signup so those pages stay clean and centered.
  const isAuthPage = pathname === "/login" || pathname === "/signup";

  return (
    <div className="app_shell">
      <ScrollToTop />
      <Navbar />

      {/* React Router switches the component rendered here based on the current URL */}
      <div className="app_main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          {/* Reuses ShopPage, but tells it to show only discounted deal items */}
          <Route path="/deals" element={<ShopPage dealsOnly />} />
          {/* ":id" is a dynamic URL parameter (example: /product/hp-victus-gaming-laptop) */}
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          {/* Reuses AuthPage for both login and signup by passing a "mode" prop */}
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Fallback: any unknown URL redirects safely back to Home ("/") */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {!isAuthPage && <Footer />}
      <ToastBanner />
    </div>
  );
}

// Wrap AppShell inside <ShopProvider> so EVERY page and component can access
// shared Cart, Wishlist, and Toast state without passing props down manually.
function App() {
  return (
    <ShopProvider>
      <AppShell />
    </ShopProvider>
  );
}

export default App;
