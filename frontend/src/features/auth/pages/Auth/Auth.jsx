// Route-level auth selector. The route supplies a view prop, this file maps
// that value to LoginForm, RegisterForm, ResetForm, or OtpForm and renders it.
import "./Auth.css";

import LoginForm from "../../components/LoginForm/LoginForm";
import OtpForm from "../../components/OtpForm/OtpForm";
import RegisterForm from "../../components/RegisterForm/RegisterForm";
import ResetForm from "../../components/ResetForm/ResetForm";
const VIEWS = {
  login: LoginForm,
  register: RegisterForm,
  reset: ResetForm,
  otp: OtpForm,
};

export default function Auth({ view = "login" }) {
  const View = VIEWS[view];

  return (
    <main className="auth-page">
      <View />
    </main>
  );
}
