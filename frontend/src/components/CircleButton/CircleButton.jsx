import "./CircleButton.css";

import next from "../../assets/icons/next.svg";

export default function CircleButton({ back = false }) {
  return (
    <span className="circle-button">
      <img
        className={`circle-button-icon${back ? " circle-button-icon-back" : ""}`}
        src={next}
        alt=""
      />
    </span>
  );
}
