// CartPage.jsx displays all products currently inside the shopping cart ("/cart").
// Users can increase/decrease quantities, remove items, see live totals,
// and proceed to the Checkout page.
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatINR } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "../components/AnimatedIcon";
import "./CartPage.css";

function CartPage() {
  // Pull live cart items, calculated totals, and cart update functions from ShopContext.
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    deliveryFee,
    cartTotal,
    updateCartQty,
    removeFromCart,
  } = useShop();

  return (
    <main className="cart_page">
      <div className="cart_container">
        <h1 className="cart_heading">
          Your Cart <span>({cartCount} {cartCount === 1 ? "Item" : "Items"})</span>
        </h1>

        {/* Show an empty-state message if the cart has 0 items, otherwise show the 2-column layout */}
        {cart.length === 0 ? (
          <div className="empty_cart_card">
            <AnimatedIcon
              name="ShoppingCart"
              animation="cart-bounce"
              size={46}
              className="empty_cart_icon"
            />
            <h2>Your cart is empty</h2>
            <p>Looks like you haven’t added any tech essentials yet.</p>
            <Link to="/shop" className="btn_primary_pink">
              <span>Start Shopping</span>
              <AnimatedIcon
                name="ArrowRight"
                animation="arrow-slide"
                size={18}
              />
            </Link>
          </div>
        ) : (
          <div className="cart_layout">
            {/* Left Column: List of Cart Item Rows */}
            <section className="cart_items_list" aria-label="Cart items">
              {cart.map(({ product, quantity }) => (
                <article key={product.id} className="cart_item_row">
                  <Link
                    to={`/product/${product.id}`}
                    className="cart_item_img_box"
                  >
                    <img src={product.image} alt={product.name} />
                  </Link>

                  <div className="cart_item_meta">
                    <Link
                      to={`/product/${product.id}`}
                      className="cart_item_name"
                    >
                      {product.name}
                    </Link>
                    <p className="cart_item_spec">{product.shortSpec}</p>
                  </div>

                  {/* Line price = unit price multiplied by item quantity */}
                  <div className="cart_item_price">
                    {formatINR(product.price * quantity)}
                  </div>

                  {/* Quantity Stepper (-1 or +1) */}
                  <div className="cart_qty_controls">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQty(product.id, -1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateCartQty(product.id, 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Trash icon removes the product completely */}
                  <button
                    type="button"
                    className="cart_delete_btn"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeFromCart(product.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))}
            </section>

            {/* Right Column: Order Summary Breakdown + Checkout Button */}
            <aside className="order_summary_card" aria-label="Order summary">
              <h2>Order Summary</h2>

              <div className="summary_rows">
                <div className="summary_row">
                  <span>Items ({cartCount})</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="summary_row">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text_green" : ""}>
                    {deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}
                  </span>
                </div>
                {cartDiscount > 0 && (
                  <div className="summary_row">
                    <span>Discount</span>
                    <span className="text_green">
                      -{formatINR(cartDiscount)}
                    </span>
                  </div>
                )}
              </div>

              <div className="summary_divider" />

              <div className="summary_total_row">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>

              <Link to="/checkout" className="checkout_cta_btn">
                <span>Proceed to Checkout</span>
                <AnimatedIcon
                  name="ArrowRight"
                  animation="arrow-slide"
                  size={18}
                />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default CartPage;
