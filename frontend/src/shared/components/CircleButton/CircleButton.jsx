// Presentational circular arrow used for forward/back cues; `back` selects the
// reversed CSS direction.
import "./CircleButton.css";

import next from "@/assets/icons/next.svg";

export default function CircleButton({ back = false }) {
  return (
    <span className="circle-button">
      <img className={`circle-icon${back ? " circle-icon-back" : ""}`} src={next} alt="" />
    </span>
  );
}
