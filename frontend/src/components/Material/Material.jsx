import logo from "./assets/logo.svg";
import chevronDown from "./assets/chevron-down.svg";
import highlight from "./assets/highlight.svg";
import uploadIcon from "./assets/upload.svg";
import "./Material.css";

const materials = [
  {
    id: "reading",
    title: "Reading material",
    detail: "river-village-passage.pdf · 2.4 MB",
    status: "uploading",
    progress: 62,
  },
  {
    id: "questions",
    title: "Questions",
    detail: "quiz3-questions.pdf · 1.2 MB",
    status: "uploaded",
  },
  {
    id: "rubric",
    title: "Scoring rubric",
    detail: "quiz3-rubric.docx · 0.4 MB",
    status: "uploaded",
  },
  {
    id: "answer-key",
    title: "Answer key or scoring criteria",
    detail: "Upload failed. The file is larger than 10 MB.",
    status: "error",
  },
];

function MaterialActions({ status }) {
  if (status === "uploading") {
    return (
      <button className="btn" type="button">
        Cancel
      </button>
    );
  }

  if (status === "error") {
    return (
      <button className="btn btn--primary" type="button">
        Try again
      </button>
    );
  }

  return (
    <div className="actions">
      <span className="chip">✓ Uploaded</span>
      <button className="btn" type="button">
        Replace
      </button>
    </div>
  );
}

export default function Materials() {
  return (
    <div className="app">
      <header className="top-bar">
        <div className="brand">
          <img src={logo} alt="" width="28" height="28" />
          Matahum
        </div>
        <button className="teacher-menu" type="button">
          <span className="avatar">MR</span>
          Ms. Reyes
          <img src={chevronDown} alt="" width="20" height="20" />
        </button>
      </header>

      <main className="page">
        <div className="page-header">
          <a className="back-link" href="/classes">
            ← All classes
          </a>
          <p className="eyebrow">Class dashboard · English · 38 students</p>
          <h1 className="title">
            <img src={highlight} alt="" />
            <span>Grade 7 · Sampaguita</span>
          </h1>
        </div>

        <nav className="tabs">
          <a className="tab" href="#overview">
            Overview
          </a>
          <a className="tab" href="#materials" aria-current="page">
            Class materials
          </a>
        </nav>

        <section className="materials-header">
          <div className="titles">
            <h2 className="section-title">Class materials</h2>
            <p className="muted">
              Upload reading passages, questions and answer keys for Grade 7 · Sampaguita.
            </p>
          </div>
          <button className="btn btn--primary btn--lg" type="button">
            Upload material
          </button>
        </section>

        <section className="materials-body">
          <div className="drop-zone">
            <span className="icon">
              <img src={uploadIcon} alt="" width="20" height="20" />
            </span>
            <p className="section-title">Drag and drop class materials here</p>
            <p className="muted">PDF, DOCX or images · up to 10 MB each</p>
            <button className="btn" type="button">
              Browse files
            </button>
          </div>

          <h2 className="section-title">Uploaded materials</h2>

          {materials.map((m) => (
            <div key={m.id} className={`upload-box upload-box--${m.status}`}>
              <span className="icon">
                <img src={uploadIcon} alt="" width="20" height="20" />
              </span>
              <div className="upload-text">
                <h3 className="section-title">{m.title}</h3>
                <p className="muted">{m.detail}</p>
                {m.status === "uploading" && (
                  <div className="progress">
                    <div className="track" role="progressbar" aria-label={m.title} aria-valuenow={m.progress}>
                      <div className="fill" style={{ width: `${m.progress}%` }} />
                    </div>
                    <span className="percent">{m.progress}%</span>
                  </div>
                )}
              </div>
              <MaterialActions status={m.status} />
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}