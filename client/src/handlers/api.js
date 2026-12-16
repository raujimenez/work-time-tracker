export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3030";

// JSON fetch wrapper. Attaches the login token unless { auth: false }.
// On 401 from an authenticated call: clears the session and goes to /login.
export const apiFetch = async (path, { method = "GET", body, auth = true } = {}) => {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${localStorage.getItem("token")}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    return { status: "error", error: "network error" };
  }

  if (auth && response.status === 401) {
    localStorage.clear();
    window.location.assign("/login");
    return { status: "error", error: "unauthorized" };
  }

  try {
    return await response.json();
  } catch (e) {
    return { status: "error", error: "invalid response" };
  }
};
