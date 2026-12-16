import fetch from 'node-fetch';
import { API_URL } from './api';

const handleLogin = async (username, password) => {
  const loginData = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });
  const loginResponse = await loginData.json();

  if(loginResponse.status === 'ok') {
    const user = loginResponse.user;
    localStorage.setItem('loggedin', "true");
    localStorage.setItem('token', loginResponse.token);
    localStorage.setItem('userid', user["ID"]);
    localStorage.setItem('username', user["USERNAME"]);
    localStorage.setItem('first', user["FIRST"]);
    localStorage.setItem('last', user["LAST"]);
    localStorage.setItem('email', user["EMAIL"]);
    return true;
  }
  return false;
}

export default handleLogin;
