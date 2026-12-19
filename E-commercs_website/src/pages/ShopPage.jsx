// ShopPage.jsx powers both "/shop" (full catalog) and "/deals" (when dealsOnly={true}).
// It reads URL query parameters (?category=laptops or ?q=mouse) and lets users
// filter products by Category, Brand, Maximum Price, and Sort order.
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { CATEGORIES, BRANDS, formatINR } from "../data/products";
import { useShop } from "../context/useShop";
import ProductCard from "../components/ProductCard";
import AnimatedIcon from "../components/AnimatedIcon";
import "./ShopPage.css";

function ShopPage({ dealsOnly = false }) {
  // Pull live products (including any products added in the Dashboard).
  const { products } = useShop();

  // Combine default brands with any new brands introduced via the Dashboard.
  const availableBrands = useMemo(() => {
    const set = new Set([...BRANDS, ...products.map((p) => p.brand)]);
    return Array.from(set).filter(Boolean);
  }, [products]);

  // useSearchParams reads query strings from the URL (e.g., /shop?category=laptops&q=victus)
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get("category") || "";
  const urlQuery = searchParams.get("q") || "";

  // Filter states controlled by the sidebar checkboxes, slider, and sort dropdown:
  const [selectedCategories, setSelectedCategories] = useState(
    urlCategory ? [urlCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sortBy, setSortBy] = useState("popularity");

  // Keep selectedCategories in sync if the user clicks a different category
  // from the Navbar dropdown while already on /shop.
  const [prevUrlCategory, setPrevUrlCategory] = useState(urlCategory);
  if (urlCategory !== prevUrlCategory) {
    setPrevUrlCategory(urlCategory);
    setSelectedCategories(urlCategory ? [urlCategory] : []);
  }

  // Add or remove a category from the active filter array
  const toggleCategory = (catId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  // Add or remove a brand from the active filter array
  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  // Reset every filter and clear the URL query string (?category=... / ?q=...)
  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMaxPrice(100000);
    setSortBy("popularity");
    setSearchParams({});
  };

  // useMemo recalculates the filtered & sorted product list ONLY when one of the
  // filter inputs changes (improves performance).
  const filteredProducts = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      // On /deals, show only products with at least 20% discount
      if (dealsOnly && p.discount < 20) return false;
      // Match selected categories (if any are checked)
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.category)
      ) {
        return false;
      }
      // Match selected brands (if any are checked)
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) {
        return false;
      }
      // Exclude products above the price slider value
      if (p.price > maxPrice) return false;
      // Match search text against product name, specs, brand, or category
      if (q) {
        const hay =
          `${p.name} ${p.subtitle} ${p.brand} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Make a shallow copy before sorting so we don't mutate the filtered array
    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "discount") sorted.sort((a, b) => b.discount - a.discount);
    return sorted;
  }, [products, dealsOnly, selectedCategories, selectedBrands, maxPrice, urlQuery, sortBy]);

  // Dynamically choose the page title based on Deals mode, Search text, or Category
  const headingTitle = dealsOnly
    ? "Hot Deals & Offers"
    : urlQuery
      ? `Search: "${urlQuery}"`
      : selectedCategories.length === 1
        ? CATEGORIES.find((c) => c.id === selectedCategories[0])?.name ||
          "All Products"
        : "All Products";

  return (
    <main className="shop_page">
      {/* Extra promotional header banner shown only on the /deals route */}
      {dealsOnly && (
        <section
          className="deals_banner"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(11, 13, 23, 0.92), rgba(230, 30, 140, 0.25)), url("/images/banners/sale-banner.png")',
          }}
        >
          <div className="deals_banner_inner">
            <span className="deals_pill">
              <AnimatedIcon name="Flame" animation="sparkle" size={15} />
              <span>Limited Time Offers</span>
            </span>
            <h1>Mega Tech Deals — Save up to 35%</h1>
            <p>Handpicked discounts on bestselling laptops, audio, and gear.</p>
          </div>
        </section>
      )}

      <div className="shop_layout">
        {/* Left Sidebar: Category, Price Range, and Brand Filters */}
        <aside className="filters_sidebar" aria-label="Product filters">
          <div className="filters_header">
            <div className="filters_title">
              <SlidersHorizontal size={17} />
              <h2>Filters</h2>
            </div>
            <button
              type="button"
              className="clear_filters_btn"
              onClick={clearAllFilters}
            >
              Clear All
            </button>
          </div>

          <div className="filter_group">
            <h3>Category</h3>
            <div className="checkbox_list">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <label key={cat.id} className="filter_checkbox">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                  />
                  <span>{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter_group">
            <h3>Price Range</h3>
            <input
              type="range"
              min="2000"
              max="100000"
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price_slider"
              aria-label="Maximum price"
            />
            <div className="price_bounds">
              <span>₹0</span>
              <span className="price_current">{formatINR(maxPrice)}</span>
            </div>
          </div>

          <div className="filter_group">
            <h3>Brand</h3>
            <div className="checkbox_list">
              {availableBrands.map((brand) => (
                <label key={brand} className="filter_checkbox">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Side: Title, Sort Dropdown, and Filtered Product Grid */}
        <section className="shop_results">
          <div className="shop_results_bar">
            <h1>
              {headingTitle}{" "}
              <span className="results_count">
                ({filteredProducts.length} Products)
              </span>
            </h1>

            <div className="sort_control">
              <label htmlFor="sort-select">Sort By:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {/* Show matching ProductCards, or a friendly "No products found" box */}
          {filteredProducts.length > 0 ? (
            <div className="shop_grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty_results">
              <AnimatedIcon name="Search" animation="float" size={40} />
              <h3>No products match your filters</h3>
              <p>Try widening your price range or clearing active filters.</p>
              <button
                type="button"
                className="btn_primary_pink"
                onClick={clearAllFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ShopPage;
