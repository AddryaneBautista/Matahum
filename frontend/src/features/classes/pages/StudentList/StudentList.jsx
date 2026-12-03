import "./StudentList.css";

import { api } from "@shared/api/http";
import Button from "@shared/components/Button/Button";
import ConfirmDialog from "@shared/components/ConfirmDialog/ConfirmDialog";
import { useCallback, useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";

import AddStudent from "../../components/AddStudent/AddStudent";
import StudentRow from "../../components/StudentRow/StudentRow";
const COLUMNS = ["Student", "Average score", "Assessments scored", "Status", "Actions"];
const average = (values) =>
  values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;

export default function StudentList() {
  const { classCode } = useParams();
  const { classroom } = useOutletContext();
  const inputRef = useRef(null);
  const targetRef = useRef(null);
  const [data, setData] = useState({ students: [], assessments: [], answers: [] });
  const [expandedId, setExpandedId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [dropping, setDropping] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const [students, assessments] = await Promise.all([
      api(`/api/classrooms/${classCode}/students`),
      api(`/api/classrooms/${classCode}/assessments`),
    ]);
    const answers = (
      await Promise.all(assessments.map((a) => api(`/api/assessments/${a.id}/answers`)))
    ).flat();
    return { students, assessments, answers };
  }, [classCode]);

  useEffect(() => {
    let active = true;

    load()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setError("Couldn't load student performance. Try refreshing.");
      });

    return () => {
      active = false;
    };
  }, [load]);

  const pick = (studentId, assessmentId) => {
    targetRef.current = { studentId, assessmentId };
    inputRef.current.click();
  };

  const upload = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file || !targetRef.current) return;
    const { studentId, assessmentId } = targetRef.current;
    api(`/api/assessments/${assessmentId}/answers`, {
      method: "POST",
      body: { studentId, filePath: file.name },
    })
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
    api(`/api/classrooms/${classCode}/students`, { method: "POST", body })
      .then((created) => {
        setData((d) => ({ ...d, students: [...d.students, created] }));
        setError("");
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
      });

  const dropStudent = () =>
    api(`/api/classrooms/${classCode}/students/${dropping.id}`, { method: "DELETE" }).then(() => {
      setData((d) => ({
        ...d,
        students: d.students.filter((s) => s.id !== dropping.id),
      }));
      setExpandedId((id) => (id === dropping.id ? null : id));
      setDropping(null);
    });

  const { students, assessments, answers } = data;
  const latest = assessments[0];

  const rows = students
    .map((s) => {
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
    <section className="student-list">
      <input ref={inputRef} type="file" hidden onChange={upload} />

      <div className="student-list-header">
        <h2 className="student-list-title">Students</h2>
        <div className="student-list-actions">
          <p className="student-list-count">
            {rows.length} {rows.length === 1 ? "student" : "students"}
          </p>

          {!adding && (
            <Button variant="secondary" onClick={() => setAdding(true)}>
              Add student
            </Button>
          )}
        </div>
      </div>

      {adding && <AddStudent onAdd={addStudent} onCancel={() => setAdding(false)} />}

      {error && <p className="student-list-status">{error}</p>}

      {!error && !rows.length && (
        <p className="student-list-status">No students in this class yet.</p>
      )}

      <div className="student-list-columns">
        {COLUMNS.map((c) => (
          <span className="student-list-column" key={c}>
            {c}
          </span>
        ))}
      </div>

      <div className="student-list-rows">
        {rows.map((s) => (
          <StudentRow
            key={s.id}
            student={s}
            assessments={assessments}
            latest={latest}
            open={expandedId === s.id}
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
          fallbackSelector=".row-toggle"
        />
      )}
    </section>
  );
}
