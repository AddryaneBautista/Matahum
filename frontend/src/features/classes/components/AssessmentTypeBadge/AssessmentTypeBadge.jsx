// Presentational assessment label. It treats SUMMATIVE specially and
// normalizes other values to FORMATIVE using shared display constants.
import "./AssessmentTypeBadge.css";

import { ASSESSMENT_TYPES } from "@shared/constants/constants";

export default function AssessmentTypeBadge({ type }) {
  const normalized = type === "SUMMATIVE" ? "SUMMATIVE" : "FORMATIVE";
  const label = ASSESSMENT_TYPES[normalized];
  const tone = normalized === "SUMMATIVE" ? "summative" : "formative";

  return <span className={`type-badge type-badge-${tone}`}>{label}</span>;
}
