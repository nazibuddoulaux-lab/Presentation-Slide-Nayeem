import React from "react";
import { createRoot } from "react-dom/client";
import "./deck.css";
import "virtual:figma.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
