// server.js is our Express backend API server (runs on http://localhost:5000).
// It connects:
//   1. Product_Dashboard (React app on port 5174) -> sends POST /api/products to add new products
//   2. E-commercs_website (React store on port 5173) -> sends GET /api/products to display all products
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Paths where products JSON and uploaded product images are stored on disk
const DATA_FILE = path.join(__dirname, "data", "products.json");
const UPLOADS_DIR = path.join(__dirname, "uploads");

// Make sure the uploads folder exists
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Middleware:
// 1. cors() allows both React apps (ports 5173 and 5174) to call this server
// 2. express.json({ limit: "10mb" }) parses JSON bodies including uploaded images
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Serve uploaded images at http://localhost:5000/uploads/<filename>
app.use("/uploads", express.static(UPLOADS_DIR));

// Helper: read all products from data/products.json
function readProducts() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

// Helper: save updated products array back to data/products.json
function writeProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
}

// Helper: if the Dashboard sent a base64 Data URL image (uploaded from PC),
// save it as a real image file in /uploads and return its "/uploads/..." URL path.
function saveUploadedImageIfBase64(imageInput) {
  if (!imageInput || typeof imageInput !== "string") {
    return "/images/products/product-laptop.png";
  }

  const match = imageInput.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/);
  if (!match) {
    // Already a regular URL or local "/images/..." path
    return imageInput.trim();
  }

  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const base64Data = match[2];
  const filename = `product-${Date.now()}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, filename);

  fs.writeFileSync(filePath, Buffer.from(base64Data, "base64"));
  return `/uploads/${filename}`;
}

// Health check route (used by Product_Dashboard to show "Express API Connected")
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "ShopKart Express API is running" });
});

// GET /api/products -> returns all products for E-commercs_website
app.get("/api/products", (_req, res) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to read products", error: err.message });
  }
});

// GET /api/products/:id -> returns one product by ID
app.get("/api/products/:id", (req, res) => {
  try {
    const products = readProducts();
    const product = products.find((p) => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Failed to load product", error: err.message });
  }
});

// POST /api/products -> called by Product_Dashboard to add a new product to the store
app.post("/api/products", (req, res) => {
  try {
    const {
      name,
      brand,
      category,
      price,
      originalPrice,
      subtitle,
      highlights,
      description,
      image,
      trending,
    } = req.body;

    // Basic validation
    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: "Product name is required" });
    }
    const numericPrice = Number(price);
    if (!numericPrice || numericPrice <= 0) {
      return res.status(400).json({ message: "Valid product price is required" });
    }

    // Create a unique URL-safe product ID
    const slug = String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const id = `${slug || "product"}-${Date.now()}`;

    const numericMrp =
      Number(originalPrice) > numericPrice
        ? Number(originalPrice)
        : Math.round(numericPrice * 1.2);
    const discount = Math.max(
      1,
      Math.round(((numericMrp - numericPrice) / numericMrp) * 100)
    );

    // Save uploaded PC image to /uploads/ (or keep URL if a link was pasted)
    const savedImagePath = saveUploadedImageIfBase64(image);

    const parsedHighlights = Array.isArray(highlights)
      ? highlights.map((h) => String(h).trim()).filter(Boolean)
      : [];

    const newProduct = {
      id,
      name: String(name).trim(),
      subtitle: String(subtitle || brand || "New Arrival").trim(),
      shortSpec: String(subtitle || brand || "New Arrival").trim(),
      category: String(category || "accessories").trim(),
      brand: String(brand || "ShopKart").trim(),
      price: numericPrice,
      originalPrice: numericMrp,
      discount,
      rating: 4.8,
      reviewsCount: "New",
      reviewsExact: 1,
      inStock: true,
      trending: Boolean(trending),
      image: savedImagePath,
      gallery: [savedImagePath],
      highlights:
        parsedHighlights.length > 0
          ? parsedHighlights
          : ["Official Brand Warranty", "Express Delivery Available"],
      description: String(
        description || "Newly added product on ShopKart."
      ).trim(),
    };

    // Put the newly added product at the top of the catalog and save to disk
    const products = readProducts();
    products.unshift(newProduct);
    writeProducts(products);

    res.status(201).json({
      message: "Product added to E-commerce Website!",
      product: newProduct,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to add product", error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`ShopKart Express Backend running on http://localhost:${PORT}`);
});
