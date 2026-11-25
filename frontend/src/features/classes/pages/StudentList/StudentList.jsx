import "./StudentList.css";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import Button from "../../../../components/Button/Button";
import { api } from "../../../../lib/api";
import AddStudent from "../../components/AddStudent/AddStudent";
import StudentRow from "../../components/StudentRow/StudentRow";

const COLUMNS = ["Student", "Average score", "Assessments scored", "Status", "Actions"];

const average = (values) =>
  values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;

export default function StudentList() {
  const { classId } = useParams();
  const inputRef = useRef(null);
  const targetRef = useRef(null);
  const [data, setData] = useState({ students: [], assessments: [], answers: [] });
  const [expandedId, setExpandedId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const [students, assessments] = await Promise.all([
      api(`/api/classrooms/${classId}/students`),
      api(`/api/classrooms/${classId}/assessments`),
    ]);
    const answers = (
      await Promise.all(assessments.map((a) => api(`/api/assessments/${a.id}/answers`)))
    ).flat();
    return { students, assessments, answers };
  }, [classId]);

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

  const addStudent = (body) =>
    api(`/api/classrooms/${classId}/students`, { method: "POST", body })
      .then((created) => {
        setData((d) => ({ ...d, students: [...d.students, created] }));
        setError("");
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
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
    <section className="overview-list">
      <input ref={inputRef} type="file" hidden onChange={upload} />

      <div className="overview-list-header">
        <h2 className="overview-list-header-heading">Students</h2>
        <div className="overview-list-header-actions">
          <p className="overview-list-header-count">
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

      {error && <p className="overview-list-status">{error}</p>}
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
            onToggle={() => setExpandedId(expandedId === s.id ? null : s.id)}
            onUpload={pick}
          />
        ))}
      </div>
    </section>
  );
}
