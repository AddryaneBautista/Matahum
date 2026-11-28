/**
 * Feature: Auth page shell
 * Purpose: Displays the correct authentication form for the current URL without duplicating layout.
 * Flow: router passes a view name -> look it up in VIEWS -> render that form inside the centered auth page.
 * State: none; the selected form is driven entirely by the view prop (defaults to login).
 * Dependencies: LoginForm, RegisterForm, ResetForm, OtpForm, Auth.css.
 */
import "./Auth.css";

import LoginForm from "../../components/LoginForm/LoginForm";
import OtpForm from "../../components/OtpForm/OtpForm";
import RegisterForm from "../../components/RegisterForm/RegisterForm";
import ResetForm from "../../components/ResetForm/ResetForm";

// Each auth route maps to one form component.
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
