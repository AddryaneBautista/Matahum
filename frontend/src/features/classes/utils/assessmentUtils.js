// Class assessment helpers: persist view preferences in sessionStorage,
// filter/sort/group assessments, calculate score summaries, and format values.
// The custom hook's update callback is memoized by storageKey.
import { useCallback, useState } from "react";

const DEFAULT_PREFS = {
  typeFilter: "ALL",
  sortBy: "date",
  groupByType: false,
};

export function useClassViewPreferences(classCode) {
  const storageKey = `matahum.classPrefs.${classCode || "default"}`;

  const [prefs, setPrefs] = useState(() => {
    try {
      const raw = sessionStorage.getItem(storageKey);
      return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const updatePref = useCallback(
    (patch) => {
      setPrefs((prev) => {
        const next = { ...prev, ...patch };
        try {
          sessionStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors.
        }
        return next;
      });
    },
    [storageKey],
  );

  return [prefs, updatePref];
}

export function normalizeType(type) {
  return type === "SUMMATIVE" ? "SUMMATIVE" : "FORMATIVE";
}

export function filterAndSortAssessments(assessments, { typeFilter, sortBy }) {
  const filtered =
    typeFilter === "ALL"
      ? [...assessments]
      : assessments.filter((a) => normalizeType(a.assessmentType) === typeFilter);

  filtered.sort((a, b) => {
    if (sortBy === "title") {
      return (a.title || "").localeCompare(b.title || "");
    }
    if (sortBy === "type") {
      const cmp = normalizeType(a.assessmentType).localeCompare(normalizeType(b.assessmentType));
      return cmp !== 0 ? cmp : (b.id ?? 0) - (a.id ?? 0);
    }
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    if (timeA !== timeB) return timeB - timeA;
    return (b.id ?? 0) - (a.id ?? 0);
  });

  return filtered;
}

export function groupAssessmentsByType(assessments) {
  return [
    {
      key: "FORMATIVE",
      label: "Formative",
      items: assessments.filter((a) => normalizeType(a.assessmentType) === "FORMATIVE"),
    },
    {
      key: "SUMMATIVE",
      label: "Summative",
      items: assessments.filter((a) => normalizeType(a.assessmentType) === "SUMMATIVE"),
    },
  ].filter((g) => g.items.length > 0);
}

export function averageScores(values) {
  if (!values.length) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

export function medianScores(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function formatPercent(value, emptyLabel = "—") {
  if (value == null) return emptyLabel;
  return `${Math.round(value * 100) / 100}%`;
}

export function formatShortDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
