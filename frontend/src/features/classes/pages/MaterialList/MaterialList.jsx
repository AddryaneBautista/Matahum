import "./MaterialList.css";

import { api } from "@shared/api/http";
import Select from "@shared/components/Select/Select";
import { useCallback, useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

import AssessmentForm from "../../components/AssessmentForm/AssessmentForm";
import FileItem from "../../components/FileItem/FileItem";
import UploadZone from "../../components/UploadZone/UploadZone";

export default function MaterialList() {
  const { classCode } = useParams();
  const { classroom } = useOutletContext();
  const [assessments, setAssessments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  const loadFiles = useCallback(
    (id) =>
      api(`/api/assessments/${id}/files`)
        .then(setFiles)
        .catch((err) => setError(err.message)),
    [],
  );

  useEffect(() => {
    api(`/api/classrooms/${classCode}/assessments`)
      .then((list) => {
        setAssessments(list);
        setSelectedId(list[0]?.id ?? null);
      })
      .catch((err) => setError(err.message));
  }, [classCode]);

  useEffect(() => {
    if (selectedId) loadFiles(selectedId);
  }, [selectedId, loadFiles]);

  const createAssessment = (form) =>
    api(`/api/classrooms/${classCode}/assessments`, { method: "POST", body: form })
      .then((created) => {
        setAssessments((list) => [created, ...list]);
        setSelectedId(created.id);
        setError("");
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
      });

  const addFiles = (picked, fileType) => {
    if (!selectedId || !picked.length) return;
    Promise.all(
      picked.map((f) =>
        api(`/api/assessments/${selectedId}/files`, {
          method: "POST",
          body: { title: f.name, filePath: f.name, fileType },
        }),
      ),
    )
      .then(() => {
        setError("");
        return loadFiles(selectedId);
      })
      .catch((err) => setError(err.message));
  };

  const removeFile = (id) =>
    api(`/api/assessment-files/${id}`, { method: "DELETE" })
      .then(() => setFiles((list) => list.filter((f) => f.id !== id)))
      .catch((err) => setError(err.message));

  return (
    <>
      <section className="material-header">
        <h2 className="material-section-title">Uploads</h2>
        <p className="material-muted">
          Create assessments and upload their files
          {classroom ? ` for ${classroom.section} · ${classroom.subject}` : ""}.
        </p>
      </section>

      {error && <p className="material-status">{error}</p>}

      <AssessmentForm onCreate={createAssessment} />

      {assessments.length > 0 && (
        <section className="material-body">
          <Select
            id="assessment"
            label="Assessment"
            value={selectedId ?? ""}
            onChange={(e) => setSelectedId(Number(e.target.value))}
          >
            {assessments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
          </Select>

          <UploadZone onFiles={addFiles} />

          <h2 className="material-section-title">Uploaded materials</h2>
          {!files.length && (
            <p className="material-muted">No files uploaded for this assessment yet.</p>
          )}
          {files.map((f) => (
            <FileItem key={f.id} file={f} onRemove={removeFile} />
          ))}
        </section>
      )}
    </>
  );
}
