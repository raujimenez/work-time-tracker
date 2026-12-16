import fetch from "node-fetch";
import { API_URL } from "./api";

const sendSignup = async (username, password, first, last, email) => {
  const userCreationData = await fetch(`${API_URL}/user`, {
    method: "POST",
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username,
      first: first ? first : null,
      last: last ? last : null,
      email: email ? email : null,
    }),
  });
  const userCreationResponse = await userCreationData.json();

  if (userCreationResponse.status === "error") {
    return false;
  }

  const userLoginData = await fetch(`${API_URL}/login/register`, {
    method: "POST",
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });
  const userLoginResponse = await userLoginData.json();

  if (userLoginResponse.status !== "ok") {
    return false;
  }
  return true;
};

export default sendSignup;
