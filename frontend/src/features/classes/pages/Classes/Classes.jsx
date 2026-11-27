/**
 * Feature: Classes list
 * Purpose: Shows every class the teacher owns and lets them create a new one.
 * Flow: on mount GET /api/classrooms -> render a tinted card per class plus the add tile -> AddClass POSTs a new class -> append and sort the list by section; an empty list shows a first-class prompt and failures show an inline message.
 * State: classes holds the loaded/created list; error shows load or create failures.
 * Dependencies: React useEffect/useState, useNavigate, TopBar, api, ROUTES, AddClass, ClassCard, Classes.css.
 */
import "./Classes.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import highlight from "../../../../assets/highlight.svg";
import TopBar from "../../../../components/TopBar/TopBar";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import AddClass from "../../components/AddClass/AddClass";
import ClassCard from "../../components/ClassCard/ClassCard";

// Card colors cycle through this list so neighboring classes look distinct.
const TINTS = ["butter", "blue", "blush", "sand"];

export default function Classes() {
  const navigate = useNavigate();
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
        // Insert locally and re-sort so the grid updates without a full refetch.
        setClasses((list) => [...list, created].sort((a, b) => a.section.localeCompare(b.section)));
        setError("");
        // Truthy result tells AddClass it can reset and collapse its form.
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
        {loaded && !error && !classes.length && (
          <p className="classes-content-status">No classes yet. Add your first class to get started.</p>
        )}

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
