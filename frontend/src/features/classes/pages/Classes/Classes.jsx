import "./Classes.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import highlight from "../../../../assets/highlight.svg";
import TopBar from "../../../../components/TopBar/TopBar";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import AddClass from "../../components/AddClass/AddClass";
import ClassCard from "../../components/ClassCard/ClassCard";

const TINTS = ["butter", "blue", "blush", "sand"];

export default function Classes() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/classrooms")
      .then(setClasses)
      .catch(() => setError("Couldn't load your classes. Try refreshing."));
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
        <div className="classes-content-header">
          <p className="classes-content-header-eyebrow">School year 2026–2027</p>
          <h1 className="classes-content-header-title">
            <img className="classes-content-header-title-highlight" src={highlight} alt="" />
            <span className="classes-content-header-title-text">Classes</span>
          </h1>
        </div>

        {error && <p className="classes-content-status">{error}</p>}

        <div className="classes-grid">
          {classes.map((item, index) => (
            <ClassCard
              key={item.id}
              item={item}
              tint={TINTS[index % TINTS.length]}
              onOpen={(id) => navigate(`${ROUTES.CLASSES}/${id}`)}
            />
          ))}
          <AddClass onAdd={addClass} />
        </div>
      </main>
    </div>
  );
}
