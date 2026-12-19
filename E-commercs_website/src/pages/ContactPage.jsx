// ContactPage.jsx provides support contact details and a working message form ("/contact").
import { useState } from "react";
import AnimatedIcon from "../components/AnimatedIcon";
import { useShop } from "../context/useShop";
import "./InfoPages.css";

function ContactPage() {
  const { showToast } = useShop();

  // Stores the form input values in one state object
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // Shows a green confirmation note below the button after sending
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" }); // Clear inputs after sending
    showToast("Message sent! Our support team will reply shortly.");
  };

  return (
    <main className="info_page">
      <div className="info_container">
        <div className="info_header">
          <span className="info_badge">
            <AnimatedIcon
              name="Headphones"
              animation="headset-wiggle"
              size={15}
            />
            <span>24/7 Support</span>
          </span>
          <h1>Contact ShopKart</h1>
          <p>
            Have a question about an order, product specs, or warranty? Send us
            a message and we’ll get right back to you.
          </p>
        </div>

        <div className="contact_grid">
          {/* Left Column: Email, Phone, and Address Cards */}
          <div className="contact_cards">
            <div className="info_card contact_info_card">
              <div className="value_icon_box">
                <AnimatedIcon name="Mail" animation="float" size={22} />
              </div>
              <div>
                <h3>Email Support</h3>
                <p>support@shopkart.in</p>
              </div>
            </div>

            <div className="info_card contact_info_card">
              <div className="value_icon_box">
                <AnimatedIcon
                  name="Phone"
                  animation="headset-wiggle"
                  size={22}
                />
              </div>
              <div>
                <h3>Toll-Free Helpline</h3>
                <p>+91 1800-200-5500</p>
              </div>
            </div>

            <div className="info_card contact_info_card">
              <div className="value_icon_box">
                <AnimatedIcon name="MapPin" animation="float" size={22} />
              </div>
              <div>
                <h3>Headquarters</h3>
                <p>Cyber Hub, Sector 24, Bengaluru, India</p>
              </div>
            </div>
          </div>

          {/* Right Column: Controlled Contact Form */}
          <form className="info_card contact_form" onSubmit={handleSubmit}>
            <h2>Send a Message</h2>
            <label>
              <span>Your Name</span>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              <span>Email Address</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label>
              <span>Message</span>
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button type="submit" className="btn_primary_pink contact_submit">
              <AnimatedIcon name="Send" animation="arrow-slide" size={16} />
              <span>Send Message</span>
            </button>
            {submitted && (
              <p className="contact_success_note">
                Thanks for reaching out! We’ve received your message.
              </p>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}

export default ContactPage;
