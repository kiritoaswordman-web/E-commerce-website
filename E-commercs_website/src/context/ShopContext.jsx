// ShopContext.jsx holds the GLOBAL state shared across the e-commerce website:
// - Products catalog fetched live from the Express backend (/api/products)
// - Cart items (add, remove, change quantity, calculate totals)
// - Wishlist items (save / unsave favorite products)
// - Toast notification messages
import { useState, useEffect } from "react";
import { PRODUCTS } from "../data/products";
import { ShopContext } from "./useShop";

// Pre-loaded demo items so the Cart page looks populated right away.
const INITIAL_CART = [
  { productId: "hp-victus-gaming-laptop", quantity: 1 },
  { productId: "noise-colorfit-pro-5", quantity: 1 },
  { productId: "boat-rockerz-550", quantity: 1 },
];

export function ShopProvider({ children }) {
  // Starts with default local PRODUCTS, then automatically updates from Express API (/api/products)
  // so any product added via the separate Product_Dashboard shows up live!
  const [products, setProducts] = useState(PRODUCTS);
  const [cart, setCart] = useState(INITIAL_CART);
  const [wishlist, setWishlist] = useState(["iqoo-neo-9-pro-5g"]);
  const [toast, setToast] = useState(null);

  // Fetch products from the Express backend when the site loads,
  // and re-fetch whenever the user switches back to this browser tab.
  useEffect(() => {
    let active = true;

    const loadProductsFromBackend = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch {
        // Backend server not running yet — keep default local PRODUCTS gracefully
      }
    };

    loadProductsFromBackend();
    window.addEventListener("focus", loadProductsFromBackend);

    return () => {
      active = false;
      window.removeEventListener("focus", loadProductsFromBackend);
    };
  }, []);

  // Displays a pop-up toast message for 2.4 seconds, then automatically hides it.
  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__shopkartToastTimer);
    window.__shopkartToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  // Adds a product to the cart (or increases quantity if already present).
  const addToCart = (productId, qty = 1) => {
    const product = products.find((p) => p.id === productId);
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    if (product) {
      showToast(`Added "${product.name}" to cart`);
    }
  };

  // Increases (+1) or decreases (-1) item quantity; removes item if quantity hits 0.
  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast("Removed from wishlist");
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved "${product.name}" to wishlist`);
      return [...prev, productId];
    });
  };

  // Match each cart item's productId to its full product details.
  const cartItemsDetailed = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean);

  // Derived totals recalculated whenever cart changes.
  const cartCount = cartItemsDetailed.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = cartItemsDetailed.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const cartDiscount =
    cartSubtotal >= 50000 ? 4000 : cartSubtotal >= 10000 ? 1000 : 0;
  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= 499 ? 0 : 99;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + deliveryFee);

  return (
    <ShopContext.Provider
      value={{
        products,
        cart: cartItemsDetailed,
        cartCount,
        cartSubtotal,
        cartDiscount,
        deliveryFee,
        cartTotal,
        wishlist,
        toast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
