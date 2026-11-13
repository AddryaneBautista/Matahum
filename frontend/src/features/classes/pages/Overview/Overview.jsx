import { useState } from "react";
import Button from "../../../../components/Button/Button";
import "./Overview.css";
import chevronDown from "../../assets/icon-chevron.svg";

const METRICS = [
  { label: "Class average score", value: "78%", caption: "Across all assessments", accent: true },
  { label: "Highest score", value: "96%", caption: "Bea C." },
  { label: "Lowest score", value: "54%", caption: "Faith G." },
  { label: "Students below passing", value: "7", caption: "of 38 students" },
];

const STUDENTS = [
  { id: "alyana", name: "Alyana R.", formative: "88%", summative: "84%", overall: "86%", passing: true },
  { id: "bea", name: "Bea C.", formative: "97%", summative: "95%", overall: "96%", passing: true },
  { id: "carlo", name: "Carlo D.", formative: "79%", summative: "74%", overall: "77%", passing: true },
  {
    id: "danica",
    name: "Danica M.",
    formative: "71%",
    summative: "66%",
    overall: "69%",
    passing: false,
    stats: [
      { label: "Overall score", value: "69%", accent: true },
      { label: "Assessments scored", value: "8 of 9" },
      { label: "Answer sheets uploaded", value: "8 of 9" },
      { label: "Trend vs. last month", value: "+4 pts" },
    ],
    assessments: [
      { name: "Quiz 3 · Formative", score: "72%", scored: true },
      { name: "Unit test 1 · Summative", score: "66%", scored: true },
      { name: "Quiz 4 · Formative", score: "—", scored: false },
    ],
  },
  { id: "enzo", name: "Enzo L.", formative: "82%", summative: "80%", overall: "81%", passing: true },
  { id: "faith", name: "Faith G.", formative: "58%", summative: "50%", overall: "54%", passing: false },
  { id: "gab", name: "Gab S.", formative: "76%", summative: "78%", overall: "77%", passing: true },
];

const COLUMNS = ["Student", "Formative avg", "Summative avg", "Overall score", "Status", "Actions"];

export default function Overview() {
  const [expandedId, setExpandedId] = useState("danica");

  const toggleStudent = (id) => setExpandedId((current) => (current === id ? null : id));

  return (
    <>
      <section className="overview-metrics">
        {METRICS.map((m) => (
          <article className="overview-metric" key={m.label}>
            <p className="overview-metric-label">{m.label}</p>
            <div className="overview-stat">
              <p className={`overview-stat-number${m.accent ? " overview-accent" : ""}`}>{m.value}</p>
              <p className="overview-stat-caption">{m.caption}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="overview-list">
        <div className="overview-list-header">
          <h2 className="overview-list-heading">Student performance</h2>
          <p className="overview-list-count">Showing 7 of 38</p>
        </div>

        <div className="overview-columns">
          {COLUMNS.map((c) => (
            <span
              key={c}
              className={`overview-cell${c === "Student" ? " overview-cell-name" : ""}${
                c === "Status" ? " overview-cell-status" : ""
              }${c === "Actions" ? " overview-cell-actions" : ""}`}
            >
              {c}
            </span>
          ))}
        </div>

        <div className="overview-rows">
          {STUDENTS.map((s) => {
            const open = expandedId === s.id;
            return (
              <div className="overview-item" key={s.id}>
                <div className="overview-row">
                  <span className="overview-cell overview-cell-name">{s.name}</span>
                  <span className="overview-cell overview-cell-muted">{s.formative}</span>
                  <span className="overview-cell overview-cell-muted">{s.summative}</span>
                  <span className={`overview-cell overview-cell-overall${s.passing ? "" : " overview-accent"}`}>
                    {s.overall}
                  </span>
                  <span className="overview-cell overview-cell-status">
                    <span className={`overview-chip ${s.passing ? "overview-chip-passing" : "overview-chip-below"}`}>
                      {s.passing ? "Passing" : "Below passing"}
                    </span>
                  </span>
                  <span className="overview-cell overview-cell-actions">
                    <Button variant="secondary">Upload answer</Button>
                    <button
                      className="overview-icon-button"
                      aria-label="Toggle student details"
                      aria-expanded={open}
                      onClick={() => toggleStudent(s.id)}
                    >
                      <img
                        className={`overview-chevron${open ? " overview-chevron-open" : ""}`}
                        src={chevronDown}
                        alt=""
                      />
                    </button>
                  </span>
                </div>

                {open && s.stats && (
                  <div className="overview-breakdown">
                    <p className="overview-breakdown-title">{s.name} · Performance breakdown</p>
                    <div className="overview-tiles">
                      {s.stats.map((t) => (
                        <div className="overview-tile" key={t.label}>
                          <p className="overview-tile-label">{t.label}</p>
                          <p className={`overview-tile-value${t.accent ? " overview-accent" : ""}`}>{t.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="overview-assessments">
                      {s.assessments.map((a) => (
                        <div className="overview-assessment" key={a.name}>
                          <span className="overview-assessment-name">{a.name}</span>
                          <span className="overview-assessment-score">{a.score}</span>
                          <span className="overview-assessment-status">
                            <span
                              className={`overview-chip ${
                                a.scored ? "overview-chip-passing" : "overview-chip-outline"
                              }`}
                            >
                              {a.scored ? "Scored" : "Not uploaded"}
                            </span>
                          </span>
                          <span className="overview-assessment-action">
                            {!a.scored && <Button variant="secondary">Upload answer</Button>}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
