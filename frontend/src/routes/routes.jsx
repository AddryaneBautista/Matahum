import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "../lib/constants";
import { LandingPage } from "../features/landing";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
