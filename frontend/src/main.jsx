/**
 * Feature: Application entry point
 * Purpose: Boots the React application into the browser so the landing page and app routes can render.
 * Flow: load global styles -> create a React root on #root -> render <App /> inside StrictMode.
 * State: none; this module only mounts the component tree.
 * Dependencies: React StrictMode, react-dom/client createRoot, App, global CSS and design tokens.
 */
import "./styles/index.css";
import "./styles/tokens.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

// Global styles load before the app so tokens and resets are available to every component.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
