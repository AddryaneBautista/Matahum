// Specific 404 content composed with the shared ErrorPage.
import ErrorPage from "./ErrorPage";

export default function NotFoundPage() {
  return (
    <ErrorPage
      code="404"
      title="Page not found"
      description="The page you are looking for may have moved or no longer exists."
    />
  );
}
