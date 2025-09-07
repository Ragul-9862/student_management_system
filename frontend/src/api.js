import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  withCredentials: false
});

export function setAuthToken(token) {
  if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete API.defaults.headers.common["Authorization"];
}

// response error handling central place
API.interceptors.response.use(
  (res) => res,
  (err) => {
    // optionally handle 401 globally
    return Promise.reject(err);
  }
);

export default API;
