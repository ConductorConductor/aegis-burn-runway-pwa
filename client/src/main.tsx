/**
 * Terminal Reserve design reminder: the app boot must preserve privacy and work as a quiet,
 * installable personal instrument. Service-worker registration never touches financial state.
 */
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Aegis could not find its application root.");
}

createRoot(root).render(<App />);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // The application remains usable online if the offline shell cannot register.
    });
  });
}
