// Navbar.jsx renders the sticky top navigation bar shown across every page.
// Features: Brand logo, route links, Categories dropdown, Search bar,
// live Wishlist/Cart count badges, and a responsive mobile menu.
import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ChevronDown, User, Menu, X } from "lucide-react";
import { CATEGORIES } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "./AnimatedIcon";
import "./Navbar.css";

function Navbar() {
  // Stores the text typed inside the search bar
  const [searchQuery, setSearchQuery] = useState("");
  // Controls whether the mobile hamburger menu is open
  const [menuOpen, setMenuOpen] = useState(false);
  // Controls whether the "Categories" dropdown menu is open
  const [catOpen, setCatOpen] = useState(false);

  // useRef points directly to the Categories dropdown DOM element
  // so we can detect clicks outside of it.
  const dropdownRef = useRef(null);

  // useNavigate() lets us change the URL programmatically in JavaScript (used on search submit).
  const navigate = useNavigate();

  // Read live cart count and wishlist items from global ShopContext.
  const { cartCount, wishlist } = useShop();

  // Close the Categories dropdown whenever the user clicks anywhere outside it.
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCatOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    // Cleanup: remove the event listener when the Navbar unmounts
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // When the user presses Enter in the search box, go to /shop?q=their-query
  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Prevents full browser page reload
    const trimmed = searchQuery.trim();
    setMenuOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  // Helper to close both mobile menu and category dropdown after clicking a link
  const closeMenus = () => {
    setMenuOpen(false);
    setCatOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar_container">
        {/* Brand Logo (Link navigates without reloading the page) */}
        <Link to="/" className="navbar_logo" onClick={closeMenus}>
          <span>ShopKart</span>
          <AnimatedIcon
            name="ShoppingCart"
            animation="cart-bounce"
            size={24}
            className="navbar_cart_logo_icon"
            fill="#e61e8c"
          />
        </Link>

        {/* Main Navigation Links (NavLink automatically adds class="active" for the current URL) */}
        <nav
          className={`navbar_links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end className="nav_link" onClick={closeMenus}>
            Home
          </NavLink>
          <NavLink to="/shop" className="nav_link" onClick={closeMenus}>
            Shop
          </NavLink>

          {/* Categories Dropdown */}
          <div className="nav_dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`nav_link nav_dropdown_btn ${catOpen ? "active" : ""}`}
              onClick={() => setCatOpen((prev) => !prev)}
              aria-expanded={catOpen}
            >
              <span>Categories</span>
              <ChevronDown
                size={15}
                className={`dropdown_chevron ${catOpen ? "rotated" : ""}`}
              />
            </button>

            {/* Only render the dropdown menu when catOpen is true */}
            {catOpen && (
              <div className="nav_dropdown_menu">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.id}`}
                    className="dropdown_item"
                    onClick={closeMenus}
                  >
                    <AnimatedIcon
                      name={cat.icon}
                      animation="hover-tilt"
                      size={16}
                      className="dropdown_item_icon"
                    />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/deals" className="nav_link" onClick={closeMenus}>
            Deals
          </NavLink>
          <NavLink to="/about" className="nav_link" onClick={closeMenus}>
            About
          </NavLink>
          <NavLink to="/contact" className="nav_link" onClick={closeMenus}>
            Contact
          </NavLink>
        </nav>

        {/* Search Bar */}
        <form
          className="navbar_search"
          role="search"
          onSubmit={handleSearchSubmit}
        >
          <Search className="search_icon" size={16} aria-hidden="true" />
          <input
            type="text"
            className="search_input"
            placeholder="Search for products, brands and more..."
            aria-label="Search products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {/* Show clear (X) button only if the user has typed something */}
          {searchQuery && (
            <button
              type="button"
              className="search_clear_btn"
              aria-label="Clear search"
              onClick={() => setSearchQuery("")}
            >
              <X size={14} />
            </button>
          )}
        </form>

        {/* Right Action Icons: Wishlist, Cart (with count badge), and Account Login */}
        <div className="navbar_actions">
          <Link
            to="/wishlist"
            className="nav_icon_btn"
            aria-label="Wishlist"
            onClick={closeMenus}
          >
            <AnimatedIcon
              name="Heart"
              animation="heart-pop"
              size={20}
              active={wishlist.length > 0}
              fill={wishlist.length > 0 ? "#e61e8c" : "none"}
              className={wishlist.length > 0 ? "icon_pink" : ""}
            />
            {wishlist.length > 0 && (
              <span className="nav_badge">{wishlist.length}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="nav_icon_btn"
            aria-label="Shopping Cart"
            onClick={closeMenus}
          >
            <AnimatedIcon
              name="ShoppingCart"
              animation="hover-tilt"
              size={20}
            />
            {cartCount > 0 && <span className="nav_badge">{cartCount}</span>}
          </Link>

          <Link
            to="/login"
            className="nav_icon_btn nav_user_btn"
            aria-label="Account Login"
            onClick={closeMenus}
          >
            <User size={19} />
          </Link>

          {/* Hamburger Menu button (visible only on mobile screens via CSS) */}
          <button
            type="button"
            className="navbar_toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
