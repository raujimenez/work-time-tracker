import { apiFetch } from "./api";

const sendSignup = async (username, password, first, last, email) => {
  const response = await apiFetch("/user", {
    method: "POST",
    auth: false,
    body: {
      username,
      password,
      first: first ? first : null,
      last: last ? last : null,
      email: email ? email : null,
    },
  });
  return response.status === "ok";
};

export default sendSignup;
