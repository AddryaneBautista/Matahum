/**
 * Feature: App shell
 * Purpose: Provides the router context that lets every page navigate and guards resolve links.
 * Flow: wrap AppRoutes in BrowserRouter -> routes render the matching page.
 * State: none; routing state is owned by BrowserRouter.
 * Dependencies: react-router-dom BrowserRouter, routes/routes.
 */
import AppRoutes from "@app/router";
import ErrorBoundary from "@shared/components/ErrorBoundary/ErrorBoundary";
import { BrowserRouter, useLocation } from "react-router-dom";

function RoutedErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutedErrorBoundary>
        <AppRoutes />
      </RoutedErrorBoundary>
    </BrowserRouter>
  );
}
