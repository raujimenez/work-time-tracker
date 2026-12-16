import { apiFetch } from './api';

const handleLogin = async (username, password) => {
  const loginResponse = await apiFetch('/login', {
    method: 'POST',
    auth: false,
    body: { username, password },
  });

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
