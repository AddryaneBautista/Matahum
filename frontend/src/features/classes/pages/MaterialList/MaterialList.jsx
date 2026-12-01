/**
 * Feature: Assessment uploads
 * Purpose: Lets a teacher create assessments for a class and manage each assessment's uploaded materials.
 * Flow: load the class's assessments -> select the first one -> load its files -> create an assessment (prepend and select it) -> upload one or more files for the selected assessment -> remove files; failures show an inline message.
 * State: assessments is the class's assessment list; selectedId chooses which assessment's files are shown; files is that assessment's materials; error shows API failures.
 * Dependencies: React useCallback/useEffect/useState, useOutletContext/useParams, Select, api, AssessmentForm, FileItem, UploadZone, MaterialList.css.
 */
import "./MaterialList.css";

import { useCallback, useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

import Select from "../../../../components/Select/Select";
import { api } from "../../../../lib/api";
import AssessmentForm from "../../components/AssessmentForm/AssessmentForm";
import FileItem from "../../components/FileItem/FileItem";
import UploadZone from "../../components/UploadZone/UploadZone";

export default function MaterialList() {
  const { classId } = useParams();
  // Classroom metadata is provided by ClassDashboard to label the page without refetching.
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
    api(`/api/classrooms/${classId}/assessments`)
      .then((list) => {
        setAssessments(list);
        // Preselect the first assessment so the upload zone is immediately usable.
        setSelectedId(list[0]?.id ?? null);
      })
      .catch((err) => setError(err.message));
  }, [classId]);

  useEffect(() => {
    // Refetch files whenever the teacher switches assessments.
    if (selectedId) loadFiles(selectedId);
  }, [selectedId, loadFiles]);

  const createAssessment = (form) =>
    api(`/api/classrooms/${classId}/assessments`, { method: "POST", body: form })
      .then((created) => {
        // New assessments appear first and become the active selection.
        setAssessments((list) => [created, ...list]);
        setSelectedId(created.id);
        setError("");
        // Truthy result tells AssessmentForm it can clear its fields.
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
      });

  const addFiles = (picked, fileType) => {
    // Nothing to upload when no assessment is selected or the picker returned no files.
    if (!selectedId || !picked.length) return;
    // Upload each file in parallel; metadata stores the file name as both title and path.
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
        // Reload from the server so the list reflects persisted ids and ordering.
        return loadFiles(selectedId);
      })
      .catch((err) => setError(err.message));
  };

  const removeFile = (id) =>
    api(`/api/assessment-files/${id}`, { method: "DELETE" })
      // Drop the row locally only after the delete succeeds.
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

      {/* Upload controls appear only once at least one assessment exists. */}
      {assessments.length > 0 && (
        <section className="material-body">
          <Select
            id="assessment"
            label="Assessment"
            value={selectedId ?? ""}
            // Option values are strings, so convert back to the numeric id used by the API.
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
