// Class-list page. On mount it GETs /api/classrooms and stores the list,
// loading flag, and any error. AddClass delegates POST creation here; a
// successful response is appended/sorted so React renders the new class.
import "./Classes.css";

import { api } from "@shared/api/http";
import TopBar from "@shared/components/TopBar/TopBar";
import { useEffect, useState } from "react";

import AddClass from "../../components/AddClass/AddClass";
import ClassCard from "../../components/ClassCard/ClassCard";
const TINTS = ["butter", "blue", "blush", "sand"];

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/classrooms")
      .then((list) => {
        setClasses(list);
        setLoaded(true);
      })
      .catch(() => {
        setError("Couldn't load your classes. Try refreshing.");
        setLoaded(true);
      });
  }, []);

  const addClass = (form) =>
    api("/api/classrooms", { method: "POST", body: form })
      .then((created) => {
        setClasses((list) => [...list, created].sort((a, b) => a.section.localeCompare(b.section)));
        setError("");
        return true;
      })
      .catch((err) => {
        setError(err.message);
        return false;
      });

  return (
    <div className="classes-page">
      <TopBar />

      <main className="classes-content">
        <div className="classes-heading">
          <h1 className="classes-heading-title">
            <span className="classes-title title-highlight">Your classes</span>
          </h1>
        </div>

        {error && <p className="classes-content-status">{error}</p>}
        {loaded && !error && !classes.length && (
          <p className="classes-content-status">
            No classes yet. Add your first class to get started.
          </p>
        )}

        <div className="classes-grid">
          {classes.map((item, index) => (
            <ClassCard key={item.id} item={item} tint={TINTS[index % TINTS.length]} />
          ))}
          <AddClass onAdd={addClass} />
        </div>
      </main>
    </div>
  );
}
