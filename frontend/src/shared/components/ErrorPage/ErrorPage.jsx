// Reusable error screen. Props determine the code, message, action label, and
// destination; the Button component handles internal navigation.
import "./ErrorPage.css";

import Button from "@shared/components/Button/Button";
import { ROUTES } from "@shared/constants/constants";

export default function ErrorPage({
  code,
  title,
  description,
  actionLabel = "Back to home",
  actionHref = ROUTES.HOME,
}) {
  return (
    <main className="error-page">
      <section className="error-page-card" aria-labelledby="error-page-title">
        <p className="error-page-code" aria-label={`Error ${code}`}>
          {code}
        </p>
        <h1 id="error-page-title" className="error-page-title">
          {title}
        </h1>
        <p className="error-page-description">{description}</p>
        <Button href={actionHref}>{actionLabel}</Button>
      </section>
    </main>
  );
}
