import { Navigate, Route, Routes } from "react-router-dom";
import { ROUTES } from "../lib/constants";
import { LandingPage } from "../features/landing";
import { Auth } from "../features/auth";
import { Profile } from "../features/profile";
import { Classes, ClassDashboard, StudentList, MaterialList } from "../features/classes";
import { getToken } from "../lib/api";

const Protected = ({ children }) => (getToken() ? children : <Navigate to={ROUTES.LOGIN} replace />);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={ROUTES.LOGIN} element={<Auth view="login" />} />
      <Route path={ROUTES.REGISTER} element={<Auth view="register" />} />
      <Route path={ROUTES.RESET} element={<Auth view="reset" />} />
      <Route path={ROUTES.OTP} element={<Auth view="otp" />} />
      <Route path={ROUTES.PROFILE} element={<Protected><Profile /></Protected>} />
      <Route path={ROUTES.CLASSES} element={<Protected><Classes /></Protected>} />
      <Route path={ROUTES.CLASS} element={<Protected><ClassDashboard /></Protected>}>
        <Route index element={<StudentList />} />
        <Route path="materials" element={<MaterialList />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
