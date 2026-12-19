// WishlistPage.jsx displays all products the user has hearted/saved ("/wishlist").
import { Link } from "react-router-dom";
import { useShop } from "../context/useShop";
import ProductCard from "../components/ProductCard";
import AnimatedIcon from "../components/AnimatedIcon";
import "./InfoPages.css";

function WishlistPage() {
  // Get live products and saved wishlist IDs from global ShopContext
  const { products, wishlist } = useShop();

  // Filter the live product catalog to keep only items whose ID is inside wishlist
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <main className="info_page">
      <div className="info_container">
        <div className="info_header">
          <span className="info_badge">
            <AnimatedIcon
              name="Heart"
              animation="heart-pop"
              size={15}
              fill="#e61e8c"
            />
            <span>Saved Items</span>
          </span>
          <h1>Your Wishlist ({savedProducts.length})</h1>
          <p>Keep track of the products you love and add them to cart anytime.</p>
        </div>

        {/* Render saved ProductCards, or an empty state prompting to browse /shop */}
        {savedProducts.length > 0 ? (
          <div className="wishlist_grid">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="info_card empty_wishlist">
            <AnimatedIcon name="Heart" animation="float" size={44} />
            <h3>No saved items yet</h3>
            <p>Tap the heart icon on any product to save it for later.</p>
            <Link to="/shop" className="btn_primary_pink">
              Explore Products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default WishlistPage;
