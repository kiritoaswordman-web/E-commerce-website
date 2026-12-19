// ProductDetailPage.jsx displays the full details for a single product
// when visiting "/product/:id" (example: /product/hp-victus-gaming-laptop).
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Star, Minus, Plus, ChevronRight } from "lucide-react";
import { CATEGORIES, formatINR } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "../components/AnimatedIcon";
import ProductCard from "../components/ProductCard";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  // useParams() extracts ":id" from the URL path (/product/:id)
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, wishlist, toggleWishlist } = useShop();

  // Look up the matching product in live products (fallback to first product if ID not found)
  const product = products.find((p) => p.id === id) || products[0];

  // Tracks which thumbnail image index is active and the selected purchase quantity
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);

  // Reset image index and quantity back to defaults if the user clicks a related product
  const [prevId, setPrevId] = useState(product.id);
  if (product.id !== prevId) {
    setPrevId(product.id);
    setSelectedImage(0);
    setQty(1);
  }

  const isWishlisted = wishlist.includes(product.id);
  const categoryName =
    CATEGORIES.find((c) => c.id === product.category)?.name || product.category;

  // Pick up to 4 other products to show in the "You May Also Like" section
  const relatedProducts = products.filter((p) => p.id !== product.id).slice(
    0,
    4
  );

  // "Buy Now" adds the chosen quantity to the cart and jumps straight to /checkout
  const handleBuyNow = () => {
    addToCart(product.id, qty);
    navigate("/checkout");
  };

  return (
    <main className="product_detail_page">
      <div className="detail_container">
        {/* Breadcrumb navigation: Home > Category > Product Name */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${product.category}`}>{categoryName}</Link>
          <ChevronRight size={14} />
          <span className="breadcrumb_current">{product.name}</span>
        </nav>

        {/* Main 2-Column Product Showcase */}
        <section className="detail_grid">
          {/* Left Column: Clickable Thumbnails + Large Product Preview */}
          <div className="detail_gallery">
            <div className="thumbnail_col">
              {product.gallery.map((imgSrc, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  className={`thumb_btn ${selectedImage === idx ? "active" : ""}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={imgSrc} alt={`${product.name} view ${idx + 1}`} />
                </button>
              ))}
            </div>

            <div className="main_image_stage">
              <img
                src={product.gallery[selectedImage] || product.image}
                alt={product.name}
                className="main_product_image"
              />
            </div>
          </div>

          {/* Right Column: Title, Rating, Price, Specs, Stock, and Purchase Controls */}
          <div className="detail_info">
            <div className="detail_title_row">
              <div>
                <h1>{product.name}</h1>
                <p className="detail_subtitle">{product.subtitle}</p>
              </div>
              <button
                type="button"
                className={`detail_wishlist_btn ${isWishlisted ? "active" : ""}`}
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(product.id)}
              >
                <AnimatedIcon
                  name="Heart"
                  animation="heart-pop"
                  size={20}
                  active={isWishlisted}
                  fill={isWishlisted ? "#e61e8c" : "none"}
                />
              </button>
            </div>

            <div className="detail_rating_row">
              <Star size={16} fill="#fbbf24" color="#fbbf24" />
              <span className="detail_rating_score">{product.rating}</span>
              <span className="detail_reviews">
                ({product.reviewsExact.toLocaleString("en-IN")} reviews)
              </span>
            </div>

            <div className="detail_price_block">
              <span className="detail_price">{formatINR(product.price)}</span>
              <span className="detail_mrp">
                {formatINR(product.originalPrice)}
              </span>
              <span className="detail_discount">-{product.discount}%</span>
            </div>

            <ul className="detail_highlights">
              {product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="detail_desc">{product.description}</p>

            <div className="stock_status">
              <AnimatedIcon
                name="CheckCircle2"
                animation="check-pop"
                size={18}
              />
              <span>In Stock — Ready for express delivery</span>
            </div>

            {/* Quantity Stepper (- 1 +) + Add to Cart + Buy Now */}
            <div className="detail_purchase_row">
              <div className="qty_stepper" aria-label="Quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus size={16} />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                className="detail_add_cart_btn"
                onClick={() => addToCart(product.id, qty)}
              >
                <AnimatedIcon
                  name="ShoppingCart"
                  animation="cart-bounce"
                  size={18}
                />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                className="detail_buy_now_btn"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>
          </div>
        </section>

        {/* Related Products Grid */}
        <section className="related_section">
          <h2>You May Also Like</h2>
          <div className="related_grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ProductDetailPage;
