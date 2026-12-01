/**
 * Feature: Student performance overview
 * Purpose: Lists students with their average score and assessment status, and supports adding, deleting, and uploading answer sheets.
 * Flow: fetch students and assessments in parallel -> fetch answers for every assessment -> derive each student's scored count/average -> render rows -> add a student, delete one after confirmation, or pick a file for a student/assessment pair -> reload data after upload.
 * State: data holds students/assessments/answers; expandedId controls which row's breakdown is open; adding shows the add form; dropping holds the student awaiting delete confirmation; error shows load/add/upload failures; refs remember the pending upload target and hidden input.
 * Dependencies: React useCallback/useEffect/useRef/useState, useParams, Button, ConfirmDialog, api, AddStudent, StudentRow, StudentList.css.
 */
import "./StudentList.css";

import { useCallback, useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

import Button from "../../../../components/Button/Button";
import ConfirmDialog from "../../../../components/ConfirmDialog/ConfirmDialog";
import { api } from "../../../../lib/api";
import AddStudent from "../../components/AddStudent/AddStudent";
import StudentRow from "../../components/StudentRow/StudentRow";

// Column headers shown only when the container is wide enough for the desktop grid.
const COLUMNS = ["Student", "Average score", "Assessments scored", "Status", "Actions"];

// Average of numeric scores, or null when the student has no scored answers.
const average = (values) =>
  values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;

export default function StudentList() {
  const { classId } = useParams();
  const { classroom } = useOutletContext();
  // Hidden input used for answer-sheet uploads; targetRef remembers which student/assessment it is for.
  const inputRef = useRef(null);
  const targetRef = useRef(null);
  const [data, setData] = useState({ students: [], assessments: [], answers: [] });
  const [expandedId, setExpandedId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [dropping, setDropping] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    // Students and assessments are independent, so fetch them together.
    const [students, assessments] = await Promise.all([
      api(`/api/classrooms/${classId}/students`),
      api(`/api/classrooms/${classId}/assessments`),
    ]);
    // Answers are per-assessment; flatten the batches into one list for easy student lookup.
    const answers = (
      await Promise.all(assessments.map((a) => api(`/api/assessments/${a.id}/answers`)))
    ).flat();
    return { students, assessments, answers };
  }, [classId]);

  useEffect(() => {
    let active = true;

    load()
      .then((result) => {
        // Ignore a response that arrives after the class changed or the page unmounted.
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setError("Couldn't load student performance. Try refreshing.");
      });

    return () => {
      // Mark this request cycle as stale during cleanup.
      active = false;
    };
  }, [load]);

  const pick = (studentId, assessmentId) => {
    // Remember the target first, then open the shared file picker.
    targetRef.current = { studentId, assessmentId };
    inputRef.current.click();
  };

  const upload = (e) => {
    const file = e.target.files[0];
    // Reset the input so choosing the same file again still triggers onChange.
    e.target.value = "";
    if (!file || !targetRef.current) return;
    const { studentId, assessmentId } = targetRef.current;
    api(`/api/assessments/${assessmentId}/answers`, {
      method: "POST",
      body: { studentId, filePath: file.name },
    })
      // Reload so scores/statuses reflect the new answer sheet.
      .then(load)
      .then(setData)
      .catch((err) => setError(err.message));
  };

  const reviewAnswer = async (answerId, teacherFeedback, finalScore) => {
    const updated = await api(`/api/student-answers/${answerId}`, {
      method: "PATCH",
      body: { teacherFeedback, finalScore },
    });
    setData((d) => ({
      ...d,
      answers: d.answers.map((answer) => (answer.id === answerId ? updated : answer)),
    }));
    return updated;
  };

  const addStudent = (body) =>
    api(`/api/classrooms/${classId}/students`, { method: "POST", body })
      .then((created) => {
        // Append locally; the derived rows sort students by last name on every render.
        setData((d) => ({ ...d, students: [...d.students, created] }));
        setError("");
        // Truthy result tells AddStudent it can close the form.
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
      });

  const dropStudent = () =>
    api(`/api/classrooms/${classId}/students/${dropping.id}`, { method: "DELETE" }).then(() => {
      setData((d) => ({
        ...d,
        students: d.students.filter((s) => s.id !== dropping.id),
      }));
      setExpandedId((id) => (id === dropping.id ? null : id));
      setDropping(null);
    });

  const { students, assessments, answers } = data;
  // The first assessment in the API response is used as the quick-upload target on each row.
  const latest = assessments[0];

  const rows = students
    .map((s) => {
      // Attach this student's answers and compute scored count plus overall average.
      const mine = answers.filter((a) => a.studentId === s.id);
      const scores = mine.filter((a) => a.finalScore != null).map((a) => Number(a.finalScore));
      return {
        ...s,
        name: `${s.firstName} ${s.lastName}`,
        mine,
        scoredCount: scores.length,
        overall: average(scores),
      };
    })
    .sort((a, b) => a.lastName.localeCompare(b.lastName));

  return (
    <section className="overview-list">
      {/* Single hidden input reused by every Upload answer button. */}
      <input ref={inputRef} type="file" hidden onChange={upload} />

      <div className="overview-list-header">
        <h2 className="overview-list-header-heading">Students</h2>
        <div className="overview-list-header-actions">
          <p className="overview-list-header-count">
            {rows.length} {rows.length === 1 ? "student" : "students"}
          </p>
          {/* Hide the trigger while the inline add form is already open. */}
          {!adding && (
            <Button variant="secondary" onClick={() => setAdding(true)}>
              Add student
            </Button>
          )}
        </div>
      </div>

      {adding && <AddStudent onAdd={addStudent} onCancel={() => setAdding(false)} />}

      {error && <p className="overview-list-status">{error}</p>}
      {/* Show the empty state only when there is no error competing for the same area. */}
      {!error && !rows.length && (
        <p className="overview-list-status">No students in this class yet.</p>
      )}

      <div className="overview-list-columns">
        {COLUMNS.map((c) => (
          <span className="overview-list-columns-cell" key={c}>
            {c}
          </span>
        ))}
      </div>

      <div className="overview-list-rows">
        {rows.map((s) => (
          <StudentRow
            key={s.id}
            student={s}
            assessments={assessments}
            latest={latest}
            open={expandedId === s.id}
            // Toggle: opening a row closes the previously expanded one.
            onToggle={() => setExpandedId(expandedId === s.id ? null : s.id)}
            onUpload={pick}
            onReview={reviewAnswer}
            onDrop={setDropping}
          />
        ))}
      </div>

      {dropping && (
        <ConfirmDialog
          title={`Delete ${dropping.name} from ${classroom?.section}?`}
          description="Their scores will be removed. This can't be undone."
          confirmLabel="Delete student"
          onCancel={() => setDropping(null)}
          onConfirm={dropStudent}
          fallbackSelector=".overview-list-row-actions-toggle"
        />
      )}
    </section>
  );
}
