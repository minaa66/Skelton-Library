import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// Import styles from the library source for development via alias
import "@auto-skeleton/react/styles/animations.css";

const container = document.getElementById("root")!;
createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
