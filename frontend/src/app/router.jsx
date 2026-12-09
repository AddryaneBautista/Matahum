// Defines the public and teacher-only routes. Protected checks /api/auth/me,
// waits while checking, then renders its child or redirects to the login page.
// ClassDashboard provides the shared layout for its nested class tabs.
import { Auth } from "@features/auth";
import { ClassDashboard, Classes, MaterialList, Reports, StudentList } from "@features/classes";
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

      <Route
        path={ROUTES.CLASS}
        element={
          <Protected>
            <ClassDashboard />
          </Protected>
        }
      >
        <Route index element={<StudentList />} />
        <Route path="assessment" element={<MaterialList />} />
        <Route path="reports" element={<Reports />} />
      </Route>
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
      <Route path={ROUTES.SERVER_ERROR} element={<ServerErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
