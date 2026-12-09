// Presentational wrapper used to render a decorative image inside the shared
// icon-badge styling; it has no state or interaction.
import "./IconBadge.css";

export default function IconBadge({ src }) {
  return (
    <span className="icon-badge">
      <img src={src} alt="" />
    </span>
  );
}
