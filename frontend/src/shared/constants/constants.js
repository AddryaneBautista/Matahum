// Shared route paths, file/assessment labels, and the frontend passing-score
// threshold used by navigation and class UI components.
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  RESET: "/reset",
  OTP: "/otp",
  PROFILE: "/profile",
  CLASSES: "/classes",
  CLASS: "/classes/:classCode",
  NOT_FOUND: "/404",
  SERVER_ERROR: "/500",
};

export const FILE_TYPES = {
  reference: "Reference",
  instructions: "Instructions",
  questions: "Questions",
  other: "Other",
};

export const ASSESSMENT_TYPES = {
  FORMATIVE: "Formative",
  SUMMATIVE: "Summative",
};

export const PASSING_SCORE = 75;
