// CheckoutPage.jsx guides the user through a 3-step checkout flow ("/checkout"):
// Step 1: Shipping Address -> Step 2: Payment Method -> Step 3: Review & Confirm Order.
import { useState } from "react";
import { Link } from "react-router-dom";
import { CreditCard, Landmark, Wallet, Banknote, ShieldCheck } from "lucide-react";
import { formatINR } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "../components/AnimatedIcon";
import "./CheckoutPage.css";

// Supported payment methods displayed as selectable radio cards in Step 2.
const PAYMENT_METHODS = [
  {
    id: "razorpay",
    label: "Razorpay (UPI, Cards, NetBanking)",
    badge: "Razorpay",
    icon: ShieldCheck,
  },
  {
    id: "upi",
    label: "UPI (GPay, PhonePe, Paytm)",
    badge: "UPI",
    icon: Wallet,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    badge: "VISA / MC",
    icon: CreditCard,
  },
  {
    id: "netbanking",
    label: "Net Banking",
    badge: "All Banks",
    icon: Landmark,
  },
  {
    id: "cod",
    label: "Cash on Delivery (COD)",
    badge: "COD",
    icon: Banknote,
  },
];

function CheckoutPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    deliveryFee,
    cartTotal,
    clearCart,
  } = useShop();

  // Current active step: 1 = Address, 2 = Payment (default), 3 = Review
  const [step, setStep] = useState(2);
  // Currently selected payment option ID
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  // Becomes true after clicking "Confirm & Pay" to show the success screen
  const [orderPlaced, setOrderPlaced] = useState(false);
  // Lazy initializer function generates a demo Order ID once when the page mounts
  const [orderId] = useState(
    () => `SK-${Math.floor(100000 + Math.random() * 900000)}`
  );
  // Editable shipping address fields used in Step 1 and summarized in Step 3
  const [address, setAddress] = useState({
    fullName: "Aarav Sharma",
    phone: "+91 98765 43210",
    street: "42 Cyber Hub, Sector 24",
    city: "Bengaluru, Karnataka",
    pincode: "560001",
  });

  // Finalizes the demo order and clears the cart in global state
  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  // If the order was just placed, render the animated Confirmation screen instead
  if (orderPlaced) {
    return (
      <main className="checkout_page">
        <div className="checkout_container">
          <div className="order_success_card">
            <div className="success_icon_ring">
              <AnimatedIcon
                name="CheckCircle2"
                animation="check-pop"
                size={52}
              />
            </div>
            <h1>Order Confirmed!</h1>
            <p className="order_id_text">Order ID: {orderId}</p>
            <p className="order_subtext">
              Thank you for shopping with ShopKart. Your items will be delivered
              to <strong>{address.street}, {address.city}</strong>.
            </p>
            <div className="success_actions">
              <Link to="/shop" className="btn_primary_pink">
                Continue Shopping
              </Link>
              <Link to="/" className="btn_secondary_outline">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout_page">
      <div className="checkout_container">
        {/* Top 3-Step Progress Bar (clickable to jump between steps) */}
        <div className="checkout_stepper" role="tablist" aria-label="Checkout steps">
          {[
            { num: 1, label: "Address" },
            { num: 2, label: "Payment" },
            { num: 3, label: "Review" },
          ].map((s, idx) => (
            <div key={s.num} className="stepper_item_wrap">
              <button
                type="button"
                className={`stepper_btn ${step === s.num ? "active" : ""} ${step > s.num ? "done" : ""}`}
                onClick={() => setStep(s.num)}
              >
                <span className="step_circle">{s.num}</span>
                <span>{s.label}</span>
              </button>
              {idx < 2 && <div className="step_connector" />}
            </div>
          ))}
        </div>

        <div className="checkout_layout">
          {/* Left Panel: Renders different content depending on active "step" (1, 2, or 3) to check is working or not */}
          <section className="checkout_panel">
            {step === 1 && (
              <div>
                <h2>Shipping Address</h2>
                <div className="address_form">
                  <label>
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) =>
                        setAddress({ ...address, fullName: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    <span>Phone Number</span>
                    <input
                      type="tel"
                      value={address.phone}
                      onChange={(e) =>
                        setAddress({ ...address, phone: e.target.value })
                      }
                    />
                  </label>
                  <label className="full_width">
                    <span>Street Address</span>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) =>
                        setAddress({ ...address, street: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    <span>City & State</span>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) =>
                        setAddress({ ...address, city: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    <span>PIN Code</span>
                    <input
                      type="text"
                      value={address.pincode}
                      onChange={(e) =>
                        setAddress({ ...address, pincode: e.target.value })
                      }
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="checkout_next_btn"
                  onClick={() => setStep(2)}
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2>Select Payment Method</h2>
                <div className="payment_methods_list">
                  {PAYMENT_METHODS.map((method) => {
                    const MethodIcon = method.icon;
                    const selected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`payment_option ${selected ? "selected" : ""}`}
                      >
                        <div className="payment_option_left">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={selected}
                            onChange={() => setPaymentMethod(method.id)}
                          />
                          <span>{method.label}</span>
                        </div>
                        <span className="payment_badge">
                          <MethodIcon size={15} />
                          <span>{method.badge}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2>Review Your Order</h2>
                <div className="review_box">
                  <h4>Delivering To</h4>
                  <p>
                    <strong>{address.fullName}</strong> ({address.phone})
                  </p>
                  <p>
                    {address.street}, {address.city} - {address.pincode}
                  </p>
                </div>
                <div className="review_box">
                  <h4>Payment Method</h4>
                  <p>
                    {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Right Panel: Persistent Order Summary with Pay button */}
          <aside className="checkout_summary_card">
            <h2>Order Summary</h2>

            <div className="checkout_mini_items">
              {cart.map(({ product, quantity }) => (
                <div key={product.id} className="checkout_mini_row">
                  <img src={product.image} alt={product.name} />
                  <div className="checkout_mini_info">
                    <p>{product.name}</p>
                    <span>Qty: {quantity}</span>
                  </div>
                  <strong>{formatINR(product.price * quantity)}</strong>
                </div>
              ))}
            </div>

            <div className="summary_divider" />

            <div className="summary_rows">
              <div className="summary_row">
                <span>Items ({cartCount})</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              <div className="summary_row">
                <span>Delivery</span>
                <span className="text_green">
                  {deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}
                </span>
              </div>
              {cartDiscount > 0 && (
                <div className="summary_row">
                  <span>Discount</span>
                  <span className="text_green">-{formatINR(cartDiscount)}</span>
                </div>
              )}
            </div>

            <div className="summary_divider" />

            <div className="summary_total_row">
              <span>Total</span>
              <span>{formatINR(cartTotal)}</span>
            </div>

            {/* Steps 1 & 2 move forward to Review; Step 3 places the order */}
            <button
              type="button"
              className="pay_now_btn"
              disabled={cart.length === 0}
              onClick={step < 3 ? () => setStep(3) : handlePlaceOrder}
            >
              <AnimatedIcon name="Lock" animation="shield-pulse" size={17} />
              <span>
                {step === 3
                  ? `Confirm & Pay ${formatINR(cartTotal)}`
                  : `Pay ${formatINR(cartTotal)}`}
              </span>
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default CheckoutPage;
