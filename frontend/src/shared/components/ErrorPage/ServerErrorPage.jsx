// Specific 500/render-failure content composed with the shared ErrorPage.
import ErrorPage from "./ErrorPage";

export default function ServerErrorPage() {
  return (
    <ErrorPage
      code="500"
      title="Something went wrong"
      description="An unexpected error occurred. Please try again or return to the home page."
      actionLabel="Back to home"
    />
  );
}
