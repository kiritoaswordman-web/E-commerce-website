// AboutPage.jsx tells the ShopKart brand story, store stats, and core values ("/about").
import { Link } from "react-router-dom";
import AnimatedIcon from "../components/AnimatedIcon";
import "./InfoPages.css";

// Static array rendered into 4 value cards using .map()
const VALUES = [
  {
    icon: "Sparkles",
    animation: "sparkle",
    title: "Curated Flagship Tech",
    desc: "Every laptop, phone, and wearable is handpicked for performance, durability, and value.",
  },
  {
    icon: "Truck",
    animation: "truck-drive",
    title: "Lightning-Fast Delivery",
    desc: "Free express delivery on all orders above ₹499 across major cities with live tracking.",
  },
  {
    icon: "ShieldCheck",
    animation: "shield-pulse",
    title: "100% Genuine Warranty",
    desc: "Official manufacturer warranty and hassle-free 7-day replacements on every purchase.",
  },
  {
    icon: "Headphones",
    animation: "headset-wiggle",
    title: "Always-On Tech Experts",
    desc: "24/7 customer support ready to help you choose specs, track orders, or resolve issues.",
  },
];

function AboutPage() {
  return (
    <main className="info_page">
      <div className="info_container">
        <div className="info_header">
          <span className="info_badge">
            <AnimatedIcon name="Sparkles" animation="sparkle" size={15} />
            <span>Our Story</span>
          </span>
          <h1>About ShopKart</h1>
          <p>
            ShopKart brings next-generation tech, gaming hardware, and smart
            lifestyle gear together in one sleek, transparent shopping
            experience.
          </p>
        </div>

        {/* Store KPI Highlights */}
        <div className="about_stats">
          <div className="stat_card">
            <strong>250K+</strong>
            <span>Happy Shoppers</span>
          </div>
          <div className="stat_card">
            <strong>1,500+</strong>
            <span>Tech Products</span>
          </div>
          <div className="stat_card">
            <strong>4.8★</strong>
            <span>Average Rating</span>
          </div>
          <div className="stat_card">
            <strong>24/7</strong>
            <span>Live Support</span>
          </div>
        </div>

        {/* 4 Brand Value Cards with Animated Icons */}
        <div className="values_grid">
          {VALUES.map((item) => (
            <article key={item.title} className="info_card value_card">
              <div className="value_icon_box">
                <AnimatedIcon
                  name={item.icon}
                  animation={item.animation}
                  size={26}
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>

        {/* Call-to-action linking directly to the Shop page */}
        <div className="about_cta_banner">
          <div>
            <h2>Ready to upgrade your setup?</h2>
            <p>Explore our latest laptops, mobiles, wearables, and deals.</p>
          </div>
          <Link to="/shop" className="btn_primary_pink">
            <span>Browse Store</span>
            <AnimatedIcon
              name="ArrowRight"
              animation="arrow-slide"
              size={18}
            />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default AboutPage;
