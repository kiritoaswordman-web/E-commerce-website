import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: "serve",
  },
  plugins: [react()],
  // Forward /api and /uploads requests to the Express backend (port 5000)
  // so products & uploaded images from Product_Dashboard appear here seamlessly.
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
      "/uploads": "http://localhost:5000",
    },
  },
});
