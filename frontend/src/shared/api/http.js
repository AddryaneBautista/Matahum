/**
 * Feature: API client
 * Purpose: Gives every page one consistent way to call the backend with the HttpOnly session cookie.
 * Flow: send an axios request with credentials -> return the response body -> normalize network and HTTP failures.
 * State: none.
 */
import axios from "axios";

const HTTP_TIMEOUT_MS = 15000;

export class ApiError extends Error {
  constructor(message, status = null, code = "REQUEST_FAILED", details = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function api(path, { method = "GET", body } = {}) {
  try {
    const { data } = await axios({
      url: path,
      method,
      data: body,
      timeout: HTTP_TIMEOUT_MS,
      baseURL: import.meta.env.VITE_API_BASE_URL || undefined,
      withCredentials: true,
      xsrfCookieName: "XSRF-TOKEN",
      xsrfHeaderName: "X-XSRF-TOKEN",
      headers: {},
      validateStatus: (status) => status >= 200 && status < 300,
    });
    // Normalize missing or falsy response bodies to null so callers can rely on a value.
    return data || null;
  } catch (err) {
    if (err.code === "ECONNABORTED") {
      throw new ApiError("The request timed out. Please try again.", 408, "TIMEOUT");
    }
    if (!err.response) {
      throw new ApiError(
        "Unable to reach the server. Check your connection and try again.",
        null,
        "NETWORK_ERROR",
        err,
      );
    }

    const status = err.response.status;
    const responseBody = err.response.data;
    const message =
      typeof responseBody?.message === "string" && responseBody.message
        ? responseBody.message
        : status >= 500
          ? "The server encountered an unexpected error."
          : "The request could not be completed.";

    throw new ApiError(message, status, responseBody?.code || `HTTP_${status}`, responseBody);
  }
}
