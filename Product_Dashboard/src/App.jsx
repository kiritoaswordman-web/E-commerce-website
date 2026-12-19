// Product_Dashboard/src/App.jsx
// Standalone React Dashboard whose ONLY job is adding new products
// to the ShopKart E-Commerce Website through our Express backend (POST /api/products).
import { useState, useEffect } from "react";
import {
  ShoppingCart,
  PackagePlus,
  Upload,
  Star,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Wifi,
  WifiOff,
} from "lucide-react";
import "./App.css";

const STORE_URL = "http://localhost:5173";

const CATEGORIES = [
  { id: "laptops", name: "Laptops" },
  { id: "mobiles", name: "Mobiles" },
  { id: "audio", name: "Audio" },
  { id: "wearables", name: "Wearables" },
  { id: "accessories", name: "Accessories" },
  { id: "gaming", name: "Gaming" },
  { id: "home-living", name: "Home & Living" },
  { id: "fashion", name: "Fashion" },
];

// Initial empty form fields
const INITIAL_FORM = {
  name: "",
  brand: "",
  category: "laptops",
  price: "",
  originalPrice: "",
  subtitle: "",
  highlightsText: "",
  description: "",
  image: "",
  trending: true,
};

function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function App() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [addedProduct, setAddedProduct] = useState(null);
  const [apiOnline, setApiOnline] = useState(false);

  // Check if the Express backend (port 5000) is reachable when the Dashboard opens
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const res = await fetch("/api/health");
        setApiOnline(res.ok);
      } catch {
        setApiOnline(false);
      }
    };
    checkBackend();
  }, []);

  // Reads a local image picked from the user's computer into a base64 Data URL
  // so Express can save it to /uploads/ and serve it to the E-Commerce Website.
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Sends the new product JSON to the Express backend via POST /api/products
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setAddedProduct(null);
    setSubmitting(true);

    try {
      const highlights = form.highlightsText
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean);

      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          brand: form.brand,
          category: form.category,
          price: Number(form.price),
          originalPrice: Number(form.originalPrice),
          subtitle: form.subtitle,
          highlights,
          description: form.description,
          image: form.image,
          trending: form.trending,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setApiOnline(true);
      setAddedProduct(data.product);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to Express backend. Make sure E-commercs_Backend is running on port 5000."
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Live preview calculations
  const previewPrice = Number(form.price) || 29990;
  const previewMrp =
    Number(form.originalPrice) > previewPrice
      ? Number(form.originalPrice)
      : Math.round(previewPrice * 1.2);
  const previewDiscount = Math.max(
    1,
    Math.round(((previewMrp - previewPrice) / previewMrp) * 100)
  );

  return (
    <div className="dash_app">
      {/* Top Bar */}
      <header className="dash_topbar">
        <div className="dash_topbar_inner">
          <div className="dash_brand">
            <span>ShopKart</span>
            <ShoppingCart className="brand_cart_icon" size={24} />
            <span className="dash_pill">Product Dashboard</span>
          </div>

          <div className="dash_topbar_right">
            <span className={`api_status ${apiOnline ? "online" : "offline"}`}>
              {apiOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
              <span>
                {apiOnline ? "Express API Connected" : "Express API Offline"}
              </span>
            </span>

            <a
              href={STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="open_store_btn"
            >
              <span>Open E-Commerce Site</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* Main Add-Product Section */}
      <main className="dash_main">
        <div className="dash_intro">
          <h1>
            <PackagePlus size={28} className="title_icon" />
            <span>Add a New Product to ShopKart</span>
          </h1>
          <p>
            Fill in the product image and details below. Submitting sends the
            product to the Express backend so it appears live on your E-Commerce
            Website.
          </p>
        </div>

        {/* Success Message Banner */}
        {addedProduct && (
          <div className="status_banner success" role="status">
            <CheckCircle2 size={20} />
            <div className="status_banner_text">
              <strong>“{addedProduct.name}”</strong> was added to your
              E-Commerce Website!
            </div>
            <a
              href={`${STORE_URL}/product/${addedProduct.id}`}
              target="_blank"
              rel="noreferrer"
              className="banner_link"
            >
              <span>View Product</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}

        {/* Error Message Banner */}
        {error && (
          <div className="status_banner error" role="alert">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="dash_grid">
          {/* Left: Product Form */}
          <form className="product_form_card" onSubmit={handleSubmit}>
            <div className="row_2">
              <label className="field">
                <span>Product Name *</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sony WH-1000XM5 Headphones"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="field">
                <span>Brand *</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sony, Apple, HP"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                />
              </label>
            </div>

            <div className="row_3">
              <label className="field">
                <span>Category</span>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Selling Price (₹) *</span>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="24990"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>

              <label className="field">
                <span>Original MRP (₹)</span>
                <input
                  type="number"
                  min="1"
                  placeholder="34990"
                  value={form.originalPrice}
                  onChange={(e) =>
                    setForm({ ...form, originalPrice: e.target.value })
                  }
                />
              </label>
            </div>

            <label className="field">
              <span>Short Specs / Subtitle *</span>
              <input
                type="text"
                required
                placeholder="e.g. Active Noise Cancellation | 30H Battery"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              />
            </label>

            {/* Product Image Upload (PC file OR URL) */}
            <div className="field">
              <span>Product Image (Upload from PC or paste Image URL)</span>
              <div className="upload_row">
                <label className="upload_btn">
                  <Upload size={16} />
                  <span>Choose Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                </label>

                <input
                  type="text"
                  placeholder="https://... or /images/products/product-laptop.png"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </div>
            </div>

            <label className="field">
              <span>Key Highlights (comma-separated)</span>
              <input
                type="text"
                placeholder="e.g. 30H Battery, Fast Charging, 1 Year Warranty"
                value={form.highlightsText}
                onChange={(e) =>
                  setForm({ ...form, highlightsText: e.target.value })
                }
              />
            </label>

            <label className="field">
              <span>Description</span>
              <textarea
                rows={3}
                placeholder="Write product details..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>

            <label className="checkbox_row">
              <input
                type="checkbox"
                checked={form.trending}
                onChange={(e) =>
                  setForm({ ...form, trending: e.target.checked })
                }
              />
              <span>Show in “Trending Products” on the Home Page</span>
            </label>

            <button
              type="submit"
              className="submit_btn"
              disabled={submitting}
            >
              <PackagePlus size={19} />
              <span>
                {submitting
                  ? "Adding Product..."
                  : "Add Product to E-Commerce Website"}
              </span>
            </button>
          </form>

          {/* Right: Live Storefront Card Preview */}
          <aside className="preview_panel">
            <span className="preview_label">Live E-Commerce Card Preview</span>
            <div className="preview_card">
              <div className="preview_top">
                <span className="discount_pill">-{previewDiscount}%</span>
                <span className="brand_pill">{form.brand || "Brand"}</span>
              </div>

              <div className="preview_image_box">
                {form.image ? (
                  <img src={form.image} alt="New product preview" />
                ) : (
                  <div className="image_placeholder">
                    <Upload size={28} />
                    <span>Upload or paste an image</span>
                  </div>
                )}
              </div>

              <h3>{form.name || "Your Product Title"}</h3>
              <p className="preview_sub">
                {form.subtitle || "Short specs will appear here"}
              </p>

              <div className="preview_rating">
                <Star size={14} fill="#fbbf24" color="#fbbf24" />
                <span>4.8</span>
                <span className="muted">(New)</span>
              </div>

              <div className="preview_prices">
                <strong>{formatINR(previewPrice)}</strong>
                <span>{formatINR(previewMrp)}</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
