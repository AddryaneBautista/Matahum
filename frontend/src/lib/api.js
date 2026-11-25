import axios from "axios";

export const getToken = () => localStorage.getItem("token");

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  try {
    const { data } = await axios({
      url: path,
      method,
      data: body,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return data || null;
  } catch (err) {
    throw new Error(err.response?.data?.message || "Request failed", { cause: err });
  }
}
