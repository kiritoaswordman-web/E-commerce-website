// ProductCard.jsx is a reusable UI card for displaying a single product.
// It is used on HomePage (Trending), ShopPage (Catalog), ProductDetailPage (Related),
// and WishlistPage.
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { formatINR } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "./AnimatedIcon";
import "./ProductCard.css";

function ProductCard({ product }) {
  // Connect to global state so clicking Heart or "Add to Cart" updates the whole app.
  const { addToCart, wishlist, toggleWishlist } = useShop();

  // Check if this product's ID is currently saved in the wishlist array.
  const isWishlisted = wishlist.includes(product.id);

  return (
    <article className="product_card">
      {/* Top row: Discount percentage pill & Wishlist heart button */}
      <div className="product_card_top">
        <span className="discount_badge">-{product.discount}%</span>
        <button
          type="button"
          className={`wishlist_btn ${isWishlisted ? "active" : ""}`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product.id)}
        >
          <AnimatedIcon
            name="Heart"
            animation="heart-pop"
            size={18}
            active={isWishlisted}
            fill={isWishlisted ? "#e61e8c" : "none"}
          />
        </button>
      </div>

      {/* Clicking the image navigates to this product's detail page (/product/:id) */}
      <Link to={`/product/${product.id}`} className="product_img_wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product_img"
          loading="lazy"
        />
      </Link>

      {/* Product Info: Title, Spec, Rating, Price, and Add to Cart button */}
      <div className="product_card_body">
        <Link to={`/product/${product.id}`} className="product_title">
          {product.name}
        </Link>
        <p className="product_spec">{product.shortSpec}</p>

        <div className="product_rating">
          <Star size={14} fill="#fbbf24" color="#fbbf24" />
          <span className="rating_val">{product.rating}</span>
          <span className="rating_count">({product.reviewsCount})</span>
        </div>

        <div className="product_price_row">
          <span className="product_price">{formatINR(product.price)}</span>
          <span className="product_original_price">
            {formatINR(product.originalPrice)}
          </span>
        </div>

        {/* Adds 1 unit of this product to the global cart */}
        <button
          type="button"
          className="add_cart_btn"
          onClick={() => addToCart(product.id, 1)}
        >
          <AnimatedIcon name="ShoppingCart" animation="hover-tilt" size={16} />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
