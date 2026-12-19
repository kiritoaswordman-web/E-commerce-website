// useShop.js creates a React Context so any page or component can easily read
// or update the Cart, Wishlist, and Toast notifications.
import { createContext, useContext } from "react";

// Empty context container (actual values are provided inside ShopContext.jsx).
export const ShopContext = createContext(null);

// Custom hook: call `const { cart, addToCart } = useShop()` inside any component.
export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error("useShop must be used inside a ShopProvider");
  }
  return ctx;
}
