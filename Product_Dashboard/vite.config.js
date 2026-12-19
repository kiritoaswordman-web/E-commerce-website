import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Runs Product_Dashboard on http://localhost:5174
// and forwards /api and /uploads requests to the Express backend on port 5000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    proxy: {
      "/api": "http://localhost:5000",
      "/uploads": "http://localhost:5000",
    },
  },
});
