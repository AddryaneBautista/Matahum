import "./Reports.css";

import { api } from "@shared/api/http";
import Button from "@shared/components/Button/Button";
import DatePicker from "@shared/components/DatePicker/DatePicker";
import Select from "@shared/components/Select/Select";
import { PASSING_SCORE } from "@shared/constants/constants";
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

import AssessmentTypeBadge from "../../components/AssessmentTypeBadge/AssessmentTypeBadge";
import {
  formatPercent,
  formatShortDate,
  useClassViewPreferences,
} from "../../utils/assessmentUtils";

const API_BASE = import.meta.env.VITE_API_URL || "";

export default function Reports() {
  const { classCode } = useParams();
  const { classroom } = useOutletContext();
  const [prefs, updatePrefs] = useClassViewPreferences(classCode);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [state, setState] = useState({ key: "", report: null, error: "" });
  const [exportError, setExportError] = useState("");
  const [exporting, setExporting] = useState(false);

  const params = new URLSearchParams();
  if (prefs.typeFilter && prefs.typeFilter !== "ALL") {
    params.set("type", prefs.typeFilter);
  }
  if (fromDate) params.set("from", fromDate);
  if (toDate) params.set("to", toDate);
  const qs = params.toString();
  const query = qs ? `?${qs}` : "";
  const requestKey = `${classCode}:${query}`;

  useEffect(() => {
    let active = true;

    api(`/api/classrooms/${classCode}/reports${query}`)
      .then((data) => {
        if (active) setState({ key: requestKey, report: data, error: "" });
      })
      .catch((err) => {
        if (active) {
          setState({
            key: requestKey,
            report: null,
            error: err.message || "Could not load class report.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [classCode, query, requestKey]);

  const loading = state.key !== requestKey;
  const { report } = state;
  const error = exportError || state.error;

  const exportCsv = async () => {
    setExporting(true);
    setExportError("");
    try {
      const res = await fetch(`${API_BASE}/api/classrooms/${classCode}/reports/export${query}`, {
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Could not export CSV report.");
      }
      const csvText = await res.text();
      const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `matahum-report-${classroom?.section || classCode}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setExportError(err.message || "Could not export CSV report.");
    } finally {
      setExporting(false);
    }
  };

  const threshold = report?.passingThreshold ?? PASSING_SCORE;

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <h2 className="reports-title">
            <span className="title-highlight">Class Reports</span>
          </h2>
          <p className="reports-muted">
            {classroom ? `${classroom.section} · ${classroom.subject} · ` : ""}
            Passing threshold: {threshold}%
          </p>
        </div>

        <div className="reports-actions no-print">
          <Button variant="secondary" onClick={exportCsv} disabled={exporting || loading}>
            {exporting ? "Exporting…" : "Export CSV"}
          </Button>
          <Button onClick={() => window.print()} disabled={loading}>
            Print / Save as PDF
          </Button>
        </div>
      </div>

      <div className="reports-filters no-print">
        <Select
          id="report-type"
          label="Assessment type"
          value={prefs.typeFilter}
          onChange={(e) => updatePrefs({ typeFilter: e.target.value })}
        >
          <option value="ALL">All types</option>
          <option value="FORMATIVE">Formative</option>
          <option value="SUMMATIVE">Summative</option>
        </Select>

        <DatePicker
          id="report-date-range"
          label="Date range"
          startDate={fromDate}
          endDate={toDate}
          onChange={({ from, to }) => {
            setFromDate(from);
            setToDate(to);
          }}
        />
      </div>

      {error && <p className="reports-error">{error}</p>}
      {loading && <p className="reports-muted">Loading report…</p>}

      {!loading && report && (
        <>
          <section className="reports-card">
            <h3 className="reports-card-title">Overview &amp; type breakdown</h3>
            <div className="reports-breakdown-grid">
              <div className="reports-stat-card">
                <p className="reports-stat-label">Overall class average</p>
                <p className="reports-stat-value">
                  {formatPercent(report.overallAverage, "Not yet scored")}
                </p>
                <p className="reports-stat-sub">
                  {report.totalAssessments}{" "}
                  {report.totalAssessments === 1 ? "assessment" : "assessments"} ·{" "}
                  {report.totalStudents} {report.totalStudents === 1 ? "student" : "students"}
                </p>
              </div>

              {[
                { label: "Formative", data: report.formative },
                { label: "Summative", data: report.summative },
              ].map((item) => (
                <div className="reports-stat-card" key={item.label}>
                  <p className="reports-stat-label">{item.label}</p>
                  <p className="reports-stat-value">
                    {formatPercent(item.data.averageScore, "Not yet scored")}
                  </p>
                  <p className="reports-stat-sub">
                    {item.data.assessmentCount}{" "}
                    {item.data.assessmentCount === 1 ? "assessment" : "assessments"} · Passing rate:{" "}
                    {formatPercent(item.data.passingRate, "Not yet scored")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="reports-card">
            <h3 className="reports-card-title">Score summary per assessment</h3>
            {report.assessments.length === 0 ? (
              <p className="reports-muted">No assessments match the selected filters.</p>
            ) : (
              <div className="reports-table-wrap">
                <table className="reports-table">
                  <thead>
                    <tr>
                      <th>Assessment</th>
                      <th>Type</th>
                      <th>Date</th>
                      <th>Scored</th>
                      <th>Min</th>
                      <th>Max</th>
                      <th>Mean</th>
                      <th>Median</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.assessments.map((a) => (
                      <tr key={a.assessmentId}>
                        <td className="reports-cell-strong">{a.title}</td>
                        <td>
                          <AssessmentTypeBadge type={a.assessmentType} />
                        </td>
                        <td>{formatShortDate(a.createdAt) || "—"}</td>
                        <td>
                          {a.scoredCount} of {a.totalStudents}
                        </td>
                        <td>{formatPercent(a.minScore, "Not yet scored")}</td>
                        <td>{formatPercent(a.maxScore, "Not yet scored")}</td>
                        <td>{formatPercent(a.meanScore, "Not yet scored")}</td>
                        <td>{formatPercent(a.medianScore, "Not yet scored")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="reports-card">
            <h3 className="reports-card-title">Per-student summary</h3>
            {report.students.length === 0 ? (
              <p className="reports-muted">No students enrolled in this class yet.</p>
            ) : (
              <div className="reports-table-wrap">
                <table className="reports-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Formative avg</th>
                      <th>Summative avg</th>
                      <th>Overall avg</th>
                      <th>Scored</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.students.map((s) => {
                      const tone = s.passing == null ? "outline" : s.passing ? "passing" : "below";
                      const label =
                        s.passing == null ? "No scores" : s.passing ? "Passing" : "Below passing";
                      return (
                        <tr key={s.studentId}>
                          <td className="reports-cell-strong">{s.studentName}</td>
                          <td>{formatPercent(s.formativeAverage, "Not yet scored")}</td>
                          <td>{formatPercent(s.summativeAverage, "Not yet scored")}</td>
                          <td>{formatPercent(s.overallAverage, "Not yet scored")}</td>
                          <td>{s.scoredCount}</td>
                          <td>
                            <span className={`status-chip status-chip-${tone}`}>{label}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
