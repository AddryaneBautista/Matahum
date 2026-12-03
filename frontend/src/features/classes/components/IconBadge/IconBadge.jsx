import "./IconBadge.css";

export default function IconBadge({ src }) {
  return (
    <span className="icon-badge">
      <img src={src} alt="" />
    </span>
  );
}
