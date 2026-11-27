/**
 * Feature: Classes feature entry
 * Purpose: Exposes the class dashboard, classes list, uploads, and student overview to the router.
 * Flow: routes import these named pages -> each page owns its own data loading.
 * State: none; these are module re-exports.
 * Dependencies: pages/ClassDashboard, pages/Classes, pages/MaterialList, pages/StudentList.
 */
export { default as ClassDashboard } from "./pages/ClassDashboard/ClassDashboard";
export { default as Classes } from "./pages/Classes/Classes";
export { default as MaterialList } from "./pages/MaterialList/MaterialList";
export { default as StudentList } from "./pages/StudentList/StudentList";
