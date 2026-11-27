/**
 * Feature: API client
 * Purpose: Gives every page one consistent way to call the backend with the signed-in user's token.
 * Flow: read token from localStorage -> send an axios request with an optional Bearer header -> return the response body -> rethrow a readable Error on failure.
 * State: none; the token is read fresh from localStorage on each call.
 * Dependencies: axios, localStorage key "token".
 */
import axios from "axios";

// Session token is persisted in localStorage by login, register, and profile updates.
export const getToken = () => localStorage.getItem("token");

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  try {
    const { data } = await axios({
      url: path,
      method,
      data: body,
      // Only attach an Authorization header when a token exists; public calls stay unauthenticated.
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    // Normalize missing or falsy response bodies to null so callers can rely on a value.
    return data || null;
  } catch (err) {
    // Prefer the backend's message, but always throw an Error so forms can show err.message.
    throw new Error(err.response?.data?.message || "Request failed", { cause: err });
  }
}
