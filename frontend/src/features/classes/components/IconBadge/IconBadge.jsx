/**
 * Feature: Icon badge
 * Purpose: Renders a small tinted circular container around an icon used in upload rows and zones.
 * Flow: parent supplies an icon source -> badge renders the image inside a fixed circle.
 * State: none; src comes from props.
 * Dependencies: IconBadge.css.
 */
import "./IconBadge.css";

export default function IconBadge({ src }) {
  return (
    <span className="icon-badge">
      <img src={src} alt="" />
    </span>
  );
}
