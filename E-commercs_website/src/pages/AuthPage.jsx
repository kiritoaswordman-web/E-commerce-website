// AuthPage.jsx handles BOTH "/login" and "/signup" using a single component.
// Pass mode="login" or mode="signup" from App.jsx to switch headings, fields, and artwork.
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AnimatedIcon from "../components/AnimatedIcon";
import { useShop } from "../context/useShop";
import "./AuthPage.css";

function AuthPage({ mode = "login" }) {
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const { showToast } = useShop();

  // Controlled form inputs
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState(""); // Email or Phone
  const [password, setPassword] = useState("");
  // Toggles password input between type="password" (hidden dots) and type="text" (visible)
  const [showPassword, setShowPassword] = useState(false);

  // Handles form submission (shows toast and returns to Home)
  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(
      isSignup
        ? `Welcome to ShopKart, ${fullName || "Shopper"}!`
        : "Logged in to ShopKart successfully!"
    );
    navigate("/");
  };

  return (
    <main className="auth_page">
      <div className="auth_card">
        {/* Left Side: Neon Shopping Bag Artwork (switches image between login and signup) */}
        <div
          className="auth_visual"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(11, 13, 23, 0.35), rgba(11, 13, 23, 0.5)), url("${
              isSignup
                ? "/images/banners/signup-bg.png"
                : "/images/banners/login-bg.png"
            }")`,
          }}
        >
          <Link to="/" className="auth_brand_logo">
            <span>ShopKart</span>
            <AnimatedIcon
              name="ShoppingCart"
              animation="cart-bounce"
              size={24}
              className="auth_brand_icon"
              fill="#e61e8c"
            />
          </Link>
        </div>

        {/* Right Side: Login / Sign Up Form */}
        <div className="auth_form_panel">
          <div className="auth_form_inner">
            <h1>{isSignup ? "Create an Account" : "Login to ShopKart"}</h1>
            <p className="auth_subtitle">
              {isSignup
                ? "Join ShopKart and start shopping today!"
                : "Welcome back! Please login to continue."}
            </p>

            <form onSubmit={handleSubmit} className="auth_form">
              {/* Full Name input is only shown in Sign Up mode */}
              {isSignup && (
                <label className="auth_field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </label>
              )}

              <label className="auth_field">
                <span>{isSignup ? "Email" : "Email or Phone"}</span>
                <input
                  type={isSignup ? "email" : "text"}
                  required
                  placeholder={
                    isSignup ? "Enter your email" : "Enter your email or phone"
                  }
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </label>

              <label className="auth_field">
                <span>Password</span>
                <div className="password_input_wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder={
                      isSignup ? "Create a password" : "Enter your password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {/* Eye button toggles password visibility */}
                  <button
                    type="button"
                    className="eye_toggle_btn"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              {!isSignup && (
                <div className="forgot_row">
                  <button
                    type="button"
                    className="forgot_link"
                    onClick={() =>
                      showToast("Password reset link sent to your email")
                    }
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <button type="submit" className="auth_submit_btn">
                {isSignup ? "Sign Up" : "Login"}
              </button>
            </form>

            {/* Bottom link to toggle between /login and /signup */}
            <p className="auth_switch_text">
              {isSignup ? (
                <>
                  Already have an account? <Link to="/login">Login</Link>
                </>
              ) : (
                <>
                  Don’t have an account? <Link to="/signup">Sign Up</Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AuthPage;
