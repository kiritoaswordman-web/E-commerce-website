// HomePage.jsx is the main landing page ("/").
// It displays 4 sections:
// 1. Auto-rotating Hero Banner carousel
// 2. Trust/Features strip (Free Delivery, Easy Returns, Secure Payment, 24/7 Support)
// 3. Shop by Category grid (8 categories)
// 4. Trending Products grid (5 featured products)
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, HERO_SLIDES } from "../data/products";
import { useShop } from "../context/useShop";
import AnimatedIcon from "../components/AnimatedIcon";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

// Data for the 4 trust cards below the hero banner.
// Each item specifies which icon + CSS animation to play.
const FEATURES = [
  {
    icon: "Truck",
    animation: "truck-drive",
    title: "Free Delivery",
    subtitle: "On orders above ₹499",
  },
  {
    icon: "RotateCcw",
    animation: "spin-return",
    title: "Easy Returns",
    subtitle: "7-day return policy",
  },
  {
    icon: "ShieldCheck",
    animation: "shield-pulse",
    title: "Secure Payment",
    subtitle: "100% safe & encrypted",
  },
  {
    icon: "Headphones",
    animation: "headset-wiggle",
    title: "24/7 Support",
    subtitle: "Always here for you",
  },
];

function HomePage() {
  // Read the live products array from ShopContext (includes items added via Dashboard).
  const { products } = useShop();

  // Keeps track of which hero slide index (0, 1, or 2) is currently visible.
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatically switches to the next hero slide every 6 seconds.
  // The cleanup function clears the interval when leaving the Home page.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  // Grab the active slide object and filter out only products marked trending: true.
  const slide = HERO_SLIDES[activeSlide];
  const trendingProducts = products.filter((p) => p.trending);

  return (
    <main className="home_page">
      {/* 1. Hero Banner Carousel */}
      <section
        className="hero_banner"
        style={{
          // Layer a dark gradient on top of the banner image so white text stays readable
          backgroundImage: `linear-gradient(90deg, rgba(11, 13, 23, 0.92) 0%, rgba(11, 13, 23, 0.62) 45%, rgba(11, 13, 23, 0.25) 100%), url("${slide.image}")`,
        }}
      >
        <div className="hero_inner">
          <div className="hero_content">
            <span className="hero_badge">
              <AnimatedIcon name="Sparkles" animation="sparkle" size={14} />
              <span>{slide.badge}</span>
            </span>

            <h1 className="hero_heading">
              {slide.titleStart} <br />
              <span>{slide.titleHighlight}</span>
            </h1>

            <p className="hero_subtitle">{slide.subtitle}</p>

            {/* Primary & Secondary Call-To-Action links */}
            <div className="hero_actions">
              <Link to={slide.primaryCta.to} className="btn_primary_pink">
                <span>{slide.primaryCta.label}</span>
                <AnimatedIcon
                  name="ArrowRight"
                  animation="arrow-slide"
                  size={18}
                />
              </Link>

              <Link to={slide.secondaryCta.to} className="btn_secondary_outline">
                {slide.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Clickable dots at the bottom of the hero to switch slides manually */}
          <div className="hero_dots" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Slide ${idx + 1}: ${s.badge}`}
                className={`hero_dot ${idx === activeSlide ? "active" : ""}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="page_container">
        {/* 2. Trust / Feature Strip */}
        <section className="features_strip" aria-label="Store highlights">
          {FEATURES.map((feat) => (
            <div key={feat.title} className="feature_card">
              <div className="feature_icon_box">
                <AnimatedIcon
                  name={feat.icon}
                  animation={feat.animation}
                  size={24}
                />
              </div>
              <div>
                <h3>{feat.title}</h3>
                <p>{feat.subtitle}</p>
              </div>
            </div>
          ))}
        </section>

        {/* 3. Shop by Category (clicking any card opens /shop filtered to that category) */}
        <section className="home_section">
          <div className="section_header">
            <h2>Shop by Category</h2>
            <Link to="/shop" className="view_all_link">
              <span>View All</span>
              <AnimatedIcon
                name="ArrowRight"
                animation="arrow-slide"
                size={16}
              />
            </Link>
          </div>

          <div className="category_grid">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="category_card"
              >
                <div className="category_icon_wrap">
                  <AnimatedIcon
                    name={cat.icon}
                    animation="hover-tilt"
                    size={28}
                  />
                </div>
                <span className="category_name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Trending Products (reuses ProductCard for each item) */}
        <section className="home_section">
          <div className="section_header">
            <h2>Trending Products</h2>
            <Link to="/shop" className="view_all_link">
              <span>View All</span>
              <AnimatedIcon
                name="ArrowRight"
                animation="arrow-slide"
                size={16}
              />
            </Link>
          </div>

          <div className="trending_grid">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
