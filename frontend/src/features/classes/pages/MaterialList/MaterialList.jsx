// Class assessment/material page. It loads assessments by route classCode,
// derives filtered/selected views from state and saved preferences, and loads
// the active assessment's file records. Create/type/file handlers call the
// REST API and update local state so the lists and results panel rerender.
import "./MaterialList.css";

import { api } from "@shared/api/http";
import Select from "@shared/components/Select/Select";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import AssessmentFilterBar from "../../components/AssessmentFilterBar/AssessmentFilterBar";
import AssessmentForm from "../../components/AssessmentForm/AssessmentForm";
import AssessmentResultsPanel from "../../components/AssessmentResultsPanel/AssessmentResultsPanel";
import AssessmentTypeBadge from "../../components/AssessmentTypeBadge/AssessmentTypeBadge";
import FileItem from "../../components/FileItem/FileItem";
import UploadZone from "../../components/UploadZone/UploadZone";
import {
  filterAndSortAssessments,
  formatShortDate,
  groupAssessmentsByType,
  useClassViewPreferences,
} from "../../utils/assessmentUtils";

export default function MaterialList() {
  const { classCode } = useParams();
  const [assessments, setAssessments] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [prefs, updatePrefs] = useClassViewPreferences(classCode);
  const [collapsedGroups, setCollapsedGroups] = useState({});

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
        setSelectedId((prev) => (list.some((a) => a.id === prev) ? prev : (list[0]?.id ?? null)));
      })
      .catch((err) => setError(err.message));
  }, [classCode]);

  const visibleAssessments = useMemo(
    () => filterAndSortAssessments(assessments, prefs),
    [assessments, prefs],
  );

  const activeSelectedId = useMemo(() => {
    if (!visibleAssessments.length) return null;
    return visibleAssessments.some((a) => a.id === selectedId)
      ? selectedId
      : visibleAssessments[0].id;
  }, [visibleAssessments, selectedId]);

  useEffect(() => {
    if (activeSelectedId) loadFiles(activeSelectedId);
  }, [activeSelectedId, loadFiles]);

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

  const updateAssessmentType = (assessmentId, assessmentType) =>
    api(`/api/assessments/${assessmentId}/type`, {
      method: "PATCH",
      body: { assessmentType },
    })
      .then((updated) => {
        setAssessments((list) => list.map((a) => (a.id === assessmentId ? updated : a)));
        setError("");
      })
      .catch((err) => setError(err.message));

  const addFiles = (picked, fileType) => {
    if (!activeSelectedId || !picked.length) return;
    Promise.all(
      picked.map((f) =>
        api(`/api/assessments/${activeSelectedId}/files`, {
          method: "POST",
          body: { title: f.name, filePath: f.name, fileType },
        }),
      ),
    )
      .then(() => {
        setError("");
        return loadFiles(activeSelectedId);
      })
      .catch((err) => setError(err.message));
  };

  const removeFile = (id) =>
    api(`/api/assessment-files/${id}`, { method: "DELETE" })
      .then(() => setFiles((list) => list.filter((f) => f.id !== id)))
      .catch((err) => setError(err.message));

  const toggleGroup = (key) => setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const renderAssessmentItem = (a) => (
    <div
      key={a.id}
      className={`material-assessment-card${a.id === activeSelectedId ? " material-assessment-card-active" : ""}`}
    >
      <button
        type="button"
        className="material-assessment-select"
        onClick={() => setSelectedId(a.id)}
      >
        <span className="material-assessment-title">{a.title}</span>
        <span className="material-assessment-meta">
          <AssessmentTypeBadge type={a.assessmentType} />
          {a.createdAt && <span>{formatShortDate(a.createdAt)}</span>}
        </span>
      </button>
      <div className="material-assessment-edit">
        <Select
          id={`type-edit-${a.id}`}
          label="Type"
          value={a.assessmentType || "FORMATIVE"}
          onChange={(e) => updateAssessmentType(a.id, e.target.value)}
        >
          <option value="FORMATIVE">Formative</option>
          <option value="SUMMATIVE">Summative</option>
        </Select>
      </div>
    </div>
  );

  const groups = prefs.groupByType ? groupAssessmentsByType(visibleAssessments) : null;

  return (
    <div className="material-page">
      <section className="material-header">
        <h2 className="material-section-title">Uploads</h2>
      </section>

      {error && <p className="material-status">{error}</p>}

      <AssessmentForm onCreate={createAssessment} />

      {assessments.length > 0 && (
        <section className="material-body">
          <div className="material-toolbar">
            <h2 className="material-section-title">Assessments</h2>
            <AssessmentFilterBar prefs={prefs} onChange={updatePrefs} idPrefix="materials" />
          </div>

          {!visibleAssessments.length && (
            <p className="material-muted">No assessments match the current filter.</p>
          )}

          {groups ? (
            <div className="material-groups">
              {groups.map((group) => {
                const isCollapsed = !!collapsedGroups[group.key];
                return (
                  <div className="material-group" key={group.key}>
                    <button
                      type="button"
                      className="material-group-toggle"
                      aria-expanded={!isCollapsed}
                      onClick={() => toggleGroup(group.key)}
                    >
                      <span>
                        {group.label} ({group.items.length})
                      </span>
                      <span>{isCollapsed ? "Show" : "Hide"}</span>
                    </button>
                    {!isCollapsed && (
                      <div className="material-assessment-list">
                        {group.items.map(renderAssessmentItem)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="material-assessment-list">
              {visibleAssessments.map(renderAssessmentItem)}
            </div>
          )}

          {activeSelectedId && (
            <>
              <UploadZone onFiles={addFiles} />

              <h2 className="material-section-title">Uploaded materials</h2>
              {!files.length && (
                <p className="material-muted">No files uploaded for this assessment yet.</p>
              )}
              {files.map((f) => (
                <FileItem key={f.id} file={f} onRemove={removeFile} />
              ))}

              <AssessmentResultsPanel assessmentId={activeSelectedId} />
            </>
          )}
        </section>
      )}
    </div>
  );
}
