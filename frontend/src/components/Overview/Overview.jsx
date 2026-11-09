import { useState } from "react";
import "./Overview.css";
import logoMark from "../assets/logo-mark.svg";
import chevronDown from "../assets/chevron-down.svg";
import titleHighlight from "../assets/title-highlight.svg";

const metrics = [
  { label: "Class average score", value: "78%", caption: "Across all assessments", accent: true },
  { label: "Highest score", value: "96%", caption: "Bea C." },
  { label: "Lowest score", value: "54%", caption: "Faith G." },
  { label: "Students below passing", value: "7", caption: "of 38 students" },
];

const students = [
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

const columns = ["Student", "Formative avg", "Summative avg", "Overall score", "Status", "Actions"];

function Chevron({ open }) {
  return <img className={open ? "chevron chevron--open" : "chevron"} src={chevronDown} alt="" />;
}

export default function Overview() {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedId, setExpandedId] = useState("danica");

  const toggleStudent = (id) => setExpandedId((current) => (current === id ? null : id));

  return (
    <div className="page">
      <header className="top-bar">
        <div className="logo">
          <img className="logo__mark" src={logoMark} alt="" />
          <span className="logo__text">Matahum</span>
        </div>
        <div className="teacher-menu">
          <span className="avatar">MR</span>
          <span className="teacher-menu__name">Ms. Reyes</span>
          <img className="chevron" src={chevronDown} alt="" />
        </div>
      </header>

      <main className="content">
        <div className="page-header">
          <a className="back-link" href="/classes">← All classes</a>
          <p className="eyebrow">Class dashboard · English · 38 students</p>
          <h1 className="title">
            <img className="title__highlight" src={titleHighlight} alt="" />
            <span className="title__text">Grade 7 · Sampaguita</span>
          </h1>
        </div>

        <nav className="tabs">
          <button
            className={activeTab === "overview" ? "tab tab--active" : "tab"}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={activeTab === "materials" ? "tab tab--active" : "tab"}
            onClick={() => setActiveTab("materials")}
          >
            Class materials
          </button>
        </nav>

        {activeTab === "overview" && (
          <>
            <section className="metrics">
              {metrics.map((metric) => (
                <article className="metric" key={metric.label}>
                  <p className="metric__label">{metric.label}</p>
                  <div className="stat">
                    <p className={metric.accent ? "stat__number stat__number--accent" : "stat__number"}>
                      {metric.value}
                    </p>
                    <p className="stat__caption">{metric.caption}</p>
                  </div>
                </article>
              ))}
            </section>

            <section className="student-list">
              <div className="list-header">
                <h2 className="list-header__heading">Student performance</h2>
                <p className="list-header__count">Showing 7 of 38</p>
              </div>

              <div className="column-headers">
                {columns.map((column) => (
                  <span className={column === "Actions" ? "cell cell--actions" : "cell"} key={column}>
                    {column}
                  </span>
                ))}
              </div>

              <div className="rows">
                {students.map((student) => {
                  const open = expandedId === student.id;
                  return (
                    <div className="student-item" key={student.id}>
                      <div className="row">
                        <span className="cell cell--name">{student.name}</span>
                        <span className="cell cell--score">{student.formative}</span>
                        <span className="cell cell--score">{student.summative}</span>
                        <span
                          className={
                            student.passing ? "cell cell--overall" : "cell cell--overall cell--accent"
                          }
                        >
                          {student.overall}
                        </span>
                        <span className="cell cell--status">
                          <span className={student.passing ? "chip chip--passing" : "chip chip--below"}>
                            {student.passing ? "Passing" : "Below passing"}
                          </span>
                        </span>
                        <span className="cell cell--actions">
                          <button className="button">Upload answer</button>
                          <button
                            className="icon-button"
                            aria-label="Toggle student details"
                            aria-expanded={open}
                            onClick={() => toggleStudent(student.id)}
                          >
                            <Chevron open={open} />
                          </button>
                        </span>
                      </div>

                      {open && student.stats && (
                        <div className="breakdown">
                          <p className="breakdown__title">{student.name} · Performance breakdown</p>
                          <div className="stat-tiles">
                            {student.stats.map((stat) => (
                              <div className="stat-tile" key={stat.label}>
                                <p className="stat-tile__label">{stat.label}</p>
                                <p
                                  className={
                                    stat.accent ? "stat-tile__value stat-tile__value--accent" : "stat-tile__value"
                                  }
                                >
                                  {stat.value}
                                </p>
                              </div>
                            ))}
                          </div>
                          <div className="assessments">
                            {student.assessments.map((assessment) => (
                              <div className="assessment-row" key={assessment.name}>
                                <span className="assessment-row__name">{assessment.name}</span>
                                <span className="assessment-row__score">{assessment.score}</span>
                                <span className="assessment-row__status">
                                  <span className={assessment.scored ? "chip chip--passing" : "chip chip--outline"}>
                                    {assessment.scored ? "Scored" : "Not uploaded"}
                                  </span>
                                </span>
                                <span className="assessment-row__action">
                                  {!assessment.scored && <button className="button">Upload answer</button>}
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
        )}
      </main>
    </div>
  );
}