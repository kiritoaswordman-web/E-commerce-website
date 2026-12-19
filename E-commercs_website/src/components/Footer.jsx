// Footer.jsx renders the bottom navigation links and copyright bar
// shown on all pages except Login and Sign Up.
import { Link } from "react-router-dom";
import AnimatedIcon from "./AnimatedIcon";
import "./Footer.css";

// Calculated once when the file loads (outside the component) to keep rendering pure.
const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">
        {/* Brand column */}
        <div className="footer_brand">
          <Link to="/" className="footer_logo">
            <span>ShopKart</span>
            <AnimatedIcon
              name="ShoppingCart"
              animation="cart-bounce"
              size={22}
              className="footer_logo_icon"
              fill="#e61e8c"
            />
          </Link>
          <p className="footer_tagline">
            Your one-stop destination for the latest tech, gaming rigs,
            smartwatches, and lifestyle essentials at unbeatable prices.
          </p>
        </div>

        {/* Category shortcuts */}
        <div className="footer_col">
          <h4>Shop</h4>
          <Link to="/shop?category=laptops">Laptops</Link>
          <Link to="/shop?category=mobiles">Mobiles</Link>
          <Link to="/shop?category=audio">Audio</Link>
          <Link to="/shop?category=wearables">Wearables</Link>
          <Link to="/deals">Hot Deals</Link>
        </div>

        {/* Company & Shopping links */}
        <div className="footer_col">
          <h4>Company</h4>
          <Link to="/about">About ShopKart</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/cart">Your Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

        {/* User account links */}
        <div className="footer_col">
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/signup">Create Account</Link>
          <Link to="/checkout">Checkout</Link>
        </div>
      </div>

      <div className="footer_bottom">
        <p>© {CURRENT_YEAR} ShopKart. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
