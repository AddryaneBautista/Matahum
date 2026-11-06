import { useRef, useState } from "react";
import "./Classes.css";
import logoMark from "./assets/logo-mark.svg";
import backgroundShapes from "./assets/background-shapes.svg";
import chevronDown from "./assets/chevron-down.svg";
import highlight from "./assets/highlight.svg";
import iconUpload from "./assets/icon-upload.svg";

const MAX_SIZE = 10 * 1024 * 1024;

const INITIAL_MATERIALS = [
  { id: 1, title: "Reading material", file: "river-village-passage.pdf · 2.4 MB", status: "uploading", progress: 62 },
  { id: 2, title: "Questions", file: "quiz3-questions.pdf · 1.2 MB", status: "uploaded" },
  { id: 3, title: "Scoring rubric", file: "quiz3-rubric.docx · 0.4 MB", status: "uploaded" },
  { id: 4, title: "Answer key or scoring criteria", status: "error", error: "Upload failed. The file is larger than 10 MB." },
];

const formatSize = (bytes) => `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function UploadIcon({ status }) {
  return (
    <div className={`icon-circle icon-circle--${status}`}>
      <img className="icon-circle__glyph" src={iconUpload} alt="" />
    </div>
  );
}

export default function Classes() {
  const [activeTab, setActiveTab] = useState("materials");
  const [materials, setMaterials] = useState(INITIAL_MATERIALS);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);
  const targetId = useRef(null);

  const openPicker = (id = null) => {
    targetId.current = id;
    inputRef.current.click();
  };

  const toItem = (file, id) =>
    file.size > MAX_SIZE
      ? { id, title: file.name, status: "error", error: "Upload failed. The file is larger than 10 MB." }
      : { id, title: file.name, file: `${file.name} · ${formatSize(file.size)}`, status: "uploaded" };

  const handleFiles = (fileList) => {
    const files = Array.from(fileList);
    if (!files.length) return;

    if (targetId.current !== null) {
      const id = targetId.current;
      setMaterials((prev) => prev.map((m) => (m.id === id ? toItem(files[0], id) : m)));
    } else {
      setMaterials((prev) => [...prev, ...files.map((f, i) => toItem(f, Date.now() + i))]);
    }
    targetId.current = null;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    targetId.current = null;
    handleFiles(e.dataTransfer.files);
  };

  const cancelUpload = (id) => setMaterials((prev) => prev.filter((m) => m.id !== id));

  return (
    <div className="page">
      <div className="page__shapes">
        <img src={backgroundShapes} alt="" />
      </div>

      <input
        ref={inputRef}
        className="page__file-input"
        type="file"
        multiple
        accept=".pdf,.docx,image/*"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <div className="layout">
        <header className="top-bar">
          <div className="logo">
            <img className="logo__mark" src={logoMark} alt="" />
            <span className="logo__name">Matahum</span>
          </div>
          <button className="teacher-menu">
            <span className="avatar">MR</span>
            <span className="teacher-menu__name">Ms. Reyes</span>
            <img className="teacher-menu__chevron" src={chevronDown} alt="" />
          </button>
        </header>

        <main className="content">
          <div className="page-header">
            <a className="back-link" href="/classes">← All classes</a>
            <p className="eyebrow">Class dashboard · English · 38 students</p>
            <div className="title">
              <img className="title__highlight" src={highlight} alt="" />
              <h1 className="title__text">Grade 7 · Sampaguita</h1>
            </div>
          </div>

          <div className="tabs" role="tablist">
            <button
              className={`tab${activeTab === "overview" ? " tab--active" : ""}`}
              role="tab"
              aria-selected={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`tab${activeTab === "materials" ? " tab--active" : ""}`}
              role="tab"
              aria-selected={activeTab === "materials"}
              onClick={() => setActiveTab("materials")}
            >
              Class materials
            </button>
          </div>

          {activeTab === "materials" && (
            <>
              <div className="materials-header">
                <div className="materials-header__titles">
                  <h2 className="heading-l">Class materials</h2>
                  <p className="body-m">
                    Upload reading passages, questions and answer keys for Grade 7 · Sampaguita.
                  </p>
                </div>
                <button className="btn btn--primary btn--lg" onClick={() => openPicker()}>
                  Upload material
                </button>
              </div>

              <div className="materials-body">
                <div
                  className={`drop-zone${dragging ? " drop-zone--active" : ""}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                >
                  <div className="icon-circle icon-circle--uploading">
                    <img className="icon-circle__glyph" src={iconUpload} alt="" />
                  </div>
                  <p className="heading-l">Drag and drop class materials here</p>
                  <p className="body-m">PDF, DOCX or images · up to 10 MB each</p>
                  <button className="btn btn--secondary" onClick={() => openPicker()}>
                    Browse files
                  </button>
                </div>

                <h3 className="heading-l">Uploaded materials</h3>

                {materials.map((m) => (
                  <div key={m.id} className={`upload-box${m.status === "error" ? " upload-box--error" : ""}`}>
                    <UploadIcon status={m.status} />

                    <div className="upload-box__text">
                      <p className="heading-l">{m.title}</p>
                      {m.status === "error" ? (
                        <p className="body-m body-m--error">{m.error}</p>
                      ) : (
                        <p className="body-m">{m.file}</p>
                      )}
                      {m.status === "uploading" && (
                        <div className="progress">
                          <div className="progress__track">
                            <div className="progress__fill" style={{ width: `${m.progress}%` }} />
                          </div>
                          <span className="caption">{m.progress}%</span>
                        </div>
                      )}
                    </div>

                    {m.status === "uploading" && (
                      <button className="btn btn--secondary" onClick={() => cancelUpload(m.id)}>
                        Cancel
                      </button>
                    )}
                    {m.status === "uploaded" && (
                      <div className="upload-box__actions">
                        <span className="chip">✓ Uploaded</span>
                        <button className="btn btn--secondary" onClick={() => openPicker(m.id)}>
                          Replace
                        </button>
                      </div>
                    )}
                    {m.status === "error" && (
                      <button className="btn btn--primary" onClick={() => openPicker(m.id)}>
                        Try again
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}