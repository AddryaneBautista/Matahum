/**
 * Feature: Authentication feature entry
 * Purpose: Exposes the shared auth page to the router.
 * Flow: router imports { Auth } -> Auth chooses the login, register, reset, or OTP form.
 * State: none; the active view is passed as a prop by the router.
 * Dependencies: pages/Auth/Auth.
 */
export { default as Auth } from "./pages/Auth/Auth";
