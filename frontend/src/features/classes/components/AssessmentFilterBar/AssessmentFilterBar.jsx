// Controlled assessment filters for type, sort order, and grouping. Values
// come from the parent preference state; each control change sends a patch
// back through onChange rather than filtering data in this component.
import "./AssessmentFilterBar.css";

import Select from "@shared/components/Select/Select";

export default function AssessmentFilterBar({ prefs, onChange, idPrefix = "filter" }) {
  return (
    <div className="assessment-filter-bar">
      <Select
        id={`${idPrefix}-type`}
        label="Type"
        value={prefs.typeFilter}
        onChange={(e) => onChange({ typeFilter: e.target.value })}
      >
        <option value="ALL">All types</option>
        <option value="FORMATIVE">Formative</option>
        <option value="SUMMATIVE">Summative</option>
      </Select>

      <Select
        id={`${idPrefix}-sort`}
        label="Sort by"
        value={prefs.sortBy}
        onChange={(e) => onChange({ sortBy: e.target.value })}
      >
        <option value="date">Date (newest)</option>
        <option value="title">Title (A–Z)</option>
        <option value="type">Type</option>
      </Select>

      <label className="assessment-filter-toggle">
        <input
          type="checkbox"
          checked={prefs.groupByType}
          onChange={(e) => onChange({ groupByType: e.target.checked })}
        />
        <span>Group by type</span>
      </label>
    </div>
  );
}
