// Frontend entry point: imports global styles, mounts App into #root, and
// wraps it in StrictMode so React can surface development-time issues.
import "./styles/index.css";
import "./styles/tokens.css";

import App from "@app/App";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
