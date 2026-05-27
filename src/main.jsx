import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import "./index.css";
import App from "./App.jsx";

// ── PWA Service Worker Registration ──────────────────────────────────────────
// registerType: 'autoUpdate' in vite.config.js means the SW will silently
// update itself in the background whenever a new build is deployed.
registerSW({
  onRegisteredSW(swUrl) {
    console.log("[SkyGlass PWA] ✅ Service Worker registered:", swUrl);
  },
  onOfflineReady() {
    console.log("[SkyGlass PWA] 📦 App is fully cached and ready to work offline!");
  },
  onNeedRefresh() {
    // autoUpdate handles this silently — no manual prompt needed
    console.log("[SkyGlass PWA] 🔄 New version available, updating in background...");
  },
  onRegisterError(error) {
    console.warn("[SkyGlass PWA] ⚠️ Service Worker registration failed:", error);
  },
});

// ── React App Mount ───────────────────────────────────────────────────────────
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
