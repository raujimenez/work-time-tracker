import { apiFetch } from "./api";

// Creates the task; the server links it to the logged-in user.
const sendDevTask = async (title, description, prsubmitted, prreviewed) => {
  const response = await apiFetch("/tasks/", {
    method: "POST",
    body: { title, description, prsubmitted, prreviewed },
  });
  return response.status === "ok";
};

export default sendDevTask;
