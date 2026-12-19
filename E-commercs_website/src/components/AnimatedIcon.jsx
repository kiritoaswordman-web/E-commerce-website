// AnimatedIcon.jsx wraps icons from the "lucide-react" library and adds CSS
// keyframe animations (defined in AnimatedIcon.css) such as bounce, float,
// truck-drive, heart-pop, and shield-pulse.
import {
  ShoppingCart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Heart,
  Sparkles,
  ArrowRight,
  Smartphone,
  Laptop,
  Watch,
  Mouse,
  Gamepad2,
  Home,
  Shirt,
  CheckCircle2,
  Flame,
  Search,
  Lock,
  Mail,
  Phone,
  MapPin,
  Send,
  LayoutDashboard,
  Users,
  PackagePlus,
  UserCheck,
} from "lucide-react";
import "./AnimatedIcon.css";

// Lookup table: lets us pass a simple string like name="Truck" instead of
// importing icons manually in every file.
const ICON_MAP = {
  ShoppingCart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Heart,
  Sparkles,
  ArrowRight,
  Smartphone,
  Laptop,
  Watch,
  Mouse,
  Gamepad2,
  Home,
  Shirt,
  CheckCircle2,
  Flame,
  Search,
  Lock,
  Mail,
  Phone,
  MapPin,
  Send,
  LayoutDashboard,
  Users,
  PackagePlus,
  UserCheck,
};

// Props:
// - name: which icon to render from ICON_MAP (defaults to Sparkles)
// - animation: CSS animation preset name (e.g., "cart-bounce", "truck-drive", "heart-pop")
// - size: icon width & height in pixels
// - active: adds "is-active" class to trigger pop animations (used for liked hearts)
// - fill: optional SVG fill color (e.g., "#e61e8c" for a filled heart or cart)
function AnimatedIcon({
  name,
  animation = "float",
  size = 22,
  className = "",
  active = false,
  fill = "none",
}) {
  const IconComponent = ICON_MAP[name] || Sparkles;

  return (
    <span
      className={`anim-icon anim-${animation} ${active ? "is-active" : ""} ${className}`}
      aria-hidden="true"
    >
      <IconComponent size={size} fill={fill} />
    </span>
  );
}

export default AnimatedIcon;
