import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "../lib/constants";
import { LandingPage } from "../features/landing";
import { Login, Register } from "../features/auth";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
