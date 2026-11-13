import Button from "../../../../components/Button/Button";
import "./Material.css";
import uploadIcon from "../../assets/icon-arrowup.svg";

const MATERIALS = [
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
  if (status === "uploading") return <Button variant="secondary">Cancel</Button>;
  if (status === "error") return <Button>Try again</Button>;
  return (
    <div className="material-actions">
      <span className="material-chip">✓ Uploaded</span>
      <Button variant="secondary">Replace</Button>
    </div>
  );
}

export default function Material() {
  return (
    <>
      <section className="material-header">
        <div className="material-titles">
          <h2 className="material-section-title">Class materials</h2>
          <p className="material-muted">
            Upload reading passages, questions and answer keys for Grade 7 · Sampaguita.
          </p>
        </div>
        <Button>Upload material</Button>
      </section>

      <section className="material-body">
        <div className="material-drop">
          <span className="material-icon">
            <img src={uploadIcon} alt="" />
          </span>
          <p className="material-section-title">Drag and drop class materials here</p>
          <p className="material-muted">PDF, DOCX or images · up to 10 MB each</p>
          <Button variant="secondary">Browse files</Button>
        </div>

        <h2 className="material-section-title">Uploaded materials</h2>

        {MATERIALS.map((m) => (
          <div key={m.id} className={`material-box material-box-${m.status}`}>
            <span className="material-icon">
              <img src={uploadIcon} alt="" />
            </span>
            <div className="material-text">
              <h3 className="material-section-title">{m.title}</h3>
              <p className="material-muted">{m.detail}</p>
              {m.status === "uploading" && (
                <div className="material-progress">
                  <div
                    className="material-track"
                    role="progressbar"
                    aria-label={m.title}
                    aria-valuenow={m.progress}
                  >
                    <div className="material-fill" style={{ width: `${m.progress}%` }} />
                  </div>
                  <span className="material-percent">{m.progress}%</span>
                </div>
              )}
            </div>
            <MaterialActions status={m.status} />
          </div>
        ))}
      </section>
    </>
  );
}
