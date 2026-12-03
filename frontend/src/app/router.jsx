/**
 * Feature: Routing and route guards
 * Purpose: Maps URLs to pages and keeps class and profile pages behind a signed-in session.
 * Flow: verify the HttpOnly session -> render public routes freely -> protect private pages -> redirect unauthenticated visitors to login -> show an error page for unknown URLs.
 * State: session holds the server verification result for the route guard.
 */
import { Auth } from "@features/auth";
import { ClassDashboard, Classes, MaterialList, StudentList } from "@features/classes";
import { LandingPage } from "@features/landing";
import { Profile } from "@features/profile";
import { api } from "@shared/api/http";
import { NotFoundPage, ServerErrorPage } from "@shared/components/ErrorPage";
import { ROUTES } from "@shared/constants/constants";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const Protected = ({ children }) => {
  const [session, setSession] = useState("checking");

  useEffect(() => {
    let active = true;
    api("/api/auth/me")
      .then(() => active && setSession("authenticated"))
      .catch(() => active && setSession("unauthenticated"));
    return () => {
      active = false;
    };
  }, []);

  if (session === "checking") return null;
  return session === "authenticated" ? children : <Navigate to={ROUTES.LOGIN} replace />;
};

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
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      <Route path={ROUTES.SERVER_ERROR} element={<ServerErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
