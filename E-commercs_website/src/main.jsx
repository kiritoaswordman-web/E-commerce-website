// main.jsx is the starting point of the entire React application.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// Find <div id="root"> in index.html and render our React app inside it.
// Wrapping <App /> in <BrowserRouter> enables page navigation (URLs like /shop, /cart, /login)
// without reloading the browser page.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
