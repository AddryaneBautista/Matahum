import "./AssessmentResultsPanel.css";

import { api } from "@shared/api/http";
import { PASSING_SCORE } from "@shared/constants/constants";
import { useEffect, useState } from "react";

import { formatPercent } from "../../utils/assessmentUtils";
import AssessmentTypeBadge from "../AssessmentTypeBadge/AssessmentTypeBadge";

const statusTone = (status, passing) => {
  if (status === "No scores") return "outline";
  if (status === "Submitted") return "pending";
  return passing ? "passing" : "below";
};

export default function AssessmentResultsPanel({ assessmentId, refreshKey = 0 }) {
  const requestKey = `${assessmentId}:${refreshKey}`;
  const [state, setState] = useState({ key: "", results: null, error: "" });

  useEffect(() => {
    if (!assessmentId) return;
    let active = true;

    api(`/api/assessments/${assessmentId}/results`)
      .then((data) => {
        if (active) setState({ key: requestKey, results: data, error: "" });
      })
      .catch((err) => {
        if (active) {
          setState({
            key: requestKey,
            results: null,
            error: err.message || "Could not load assessment results.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [assessmentId, requestKey]);

  const loading = !!assessmentId && state.key !== requestKey;
  if (loading) return <p className="results-panel-muted">Loading class results…</p>;
  if (state.error) return <p className="results-panel-error">{state.error}</p>;
  const { results } = state;
  if (!results) return null;

  const threshold = results.passingThreshold ?? PASSING_SCORE;

  return (
    <div className="results-panel">
      <div className="results-panel-header">
        <div>
          <h3 className="results-panel-title">{results.title} · Class results</h3>
          <p className="results-panel-muted">
            Passing threshold: {threshold}% · {results.scoredCount} of {results.totalStudents}{" "}
            students scored
          </p>
        </div>
        <AssessmentTypeBadge type={results.assessmentType} />
      </div>

      <div className="results-panel-stats">
        {[
          { label: "Class average", value: formatPercent(results.averageScore, "Not yet scored") },
          { label: "Highest", value: formatPercent(results.highestScore, "Not yet scored") },
          { label: "Lowest", value: formatPercent(results.lowestScore, "Not yet scored") },
          { label: "Median", value: formatPercent(results.medianScore, "Not yet scored") },
        ].map((stat) => (
          <div className="results-stat-tile" key={stat.label}>
            <span className="results-stat-label">{stat.label}</span>
            <span className="results-stat-value">{stat.value}</span>
          </div>
        ))}
      </div>

      {results.studentScores.length === 0 ? (
        <p className="results-panel-muted">No students enrolled in this class yet.</p>
      ) : (
        <div className="results-student-table">
          <div className="results-student-head">
            <span>Student</span>
            <span>Score</span>
            <span>Status</span>
          </div>
          {results.studentScores.map((row) => (
            <div className="results-student-row" key={row.studentId}>
              <span className="results-student-name">{row.studentName}</span>
              <span className="results-student-score">
                {row.score == null ? "Not yet scored" : formatPercent(Number(row.score))}
              </span>
              <span>
                <span className={`status-chip status-chip-${statusTone(row.status, row.passing)}`}>
                  {row.status}
                </span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
