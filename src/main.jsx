import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/figtree";
import "@fontsource-variable/kode-mono";
import { ThemeProvider } from "./theme.jsx";
import { GameProvider } from "./game.jsx";
import App from "./App.jsx";
import { preload } from "./pages.jsx";
import "./styles.css";
window.__up = true;
try { sessionStorage.removeItem("boot"); } catch { /* storage unavailable */ }
// Save a copy of the site for bad moments, once the page has finished its own work.
if (import.meta.env.PROD && "serviceWorker" in navigator && !navigator.connection?.saveData)
  addEventListener("load", () => setTimeout(() => navigator.serviceWorker.register("/sw.js").catch(() => {}), 3000));
// The first page's file is already on its way (see vite.config.js), so give it a moment and skip the skeleton. A slow one gets the skeleton.
const start = () => createRoot(document.getElementById("root")).render(
  <BrowserRouter><MotionConfig reducedMotion="user"><ThemeProvider><GameProvider><App /></GameProvider></ThemeProvider></MotionConfig></BrowserRouter>
);
Promise.race([preload(location.pathname), new Promise((r) => setTimeout(r, 1000))]).then(start, start);
