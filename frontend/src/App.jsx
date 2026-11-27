/**
 * Feature: App shell
 * Purpose: Provides the router context that lets every page navigate and guards resolve links.
 * Flow: wrap AppRoutes in BrowserRouter -> routes render the matching page.
 * State: none; routing state is owned by BrowserRouter.
 * Dependencies: react-router-dom BrowserRouter, routes/routes.
 */
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/routes";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
