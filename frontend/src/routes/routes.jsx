/**
 * Feature: Routing and route guards
 * Purpose: Maps URLs to pages and keeps class and profile pages behind a signed-in session.
 * Flow: read the token -> render public routes freely -> wrap protected pages in Protected -> redirect unauthenticated visitors to login -> send unknown URLs home.
 * State: token is checked on each render by getToken(); no React state is stored here.
 * Dependencies: react-router-dom Navigate/Route/Routes, auth/classes/landing/profile features, getToken, ROUTES.
 */
import { Navigate, Route, Routes } from "react-router-dom";

import { Auth } from "../features/auth";
import { ClassDashboard, Classes, MaterialList, StudentList } from "../features/classes";
import { LandingPage } from "../features/landing";
import { Profile } from "../features/profile";
import { getToken } from "../lib/api";
import { ROUTES } from "../lib/constants";

// Guard: sends visitors without a stored token to login and replaces history so Back cannot reopen the protected URL.
const Protected = ({ children }) =>
  getToken() ? children : <Navigate to={ROUTES.LOGIN} replace />;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      {/* All auth screens share one page and switch form content via the view prop. */}
      <Route path={ROUTES.LOGIN} element={<Auth view="login" />} />
      <Route path={ROUTES.REGISTER} element={<Auth view="register" />} />
      <Route path={ROUTES.RESET} element={<Auth view="reset" />} />
      <Route path={ROUTES.OTP} element={<Auth view="otp" />} />
      <Route
        path={ROUTES.PROFILE}
        element={
          <Protected>
            <Profile />
          </Protected>
        }
      />
      <Route
        path={ROUTES.CLASSES}
        element={
          <Protected>
            <Classes />
          </Protected>
        }
      />
      {/* Nested class routes render inside ClassDashboard; the index tab is the student overview. */}
      <Route
        path={ROUTES.CLASS}
        element={
          <Protected>
            <ClassDashboard />
          </Protected>
        }
      >
        <Route index element={<StudentList />} />
        <Route path="materials" element={<MaterialList />} />
      </Route>
      {/* Unknown URLs fall back to the landing page instead of a blank screen. */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
