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
