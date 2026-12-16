export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3030";

// Headers for authenticated JSON requests (sends the login token).
export const authHeaders = () => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});
