/**
 * Feature: Shared constants
 * Purpose: Keeps route paths and file-type labels in one place so navigation and uploads stay consistent.
 * Flow: components import these maps instead of hardcoding strings.
 * State: none; both exports are static lookup objects.
 * Dependencies: none.
 */

// Central route table used by links, navigation calls, and the route definitions.
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  RESET: "/reset",
  OTP: "/otp",
  PROFILE: "/profile",
  CLASSES: "/classes",
  CLASS: "/classes/:classId",
  NOT_FOUND: "/404",
  SERVER_ERROR: "/500",
};

// Upload categories shown in the file-type select and resolved to labels in file lists.
export const FILE_TYPES = {
  reference: "Reference",
  instructions: "Instructions",
  questions: "Questions",
  other: "Other",
};
