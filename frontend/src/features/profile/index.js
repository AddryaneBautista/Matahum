/**
 * Feature: Profile feature entry
 * Purpose: Exposes the teacher profile page to the router.
 * Flow: router imports { Profile } -> page loads and edits the signed-in account.
 * State: none; this is a module re-export.
 * Dependencies: pages/Profile/Profile.
 */
export { default as Profile } from "./pages/Profile/Profile";
