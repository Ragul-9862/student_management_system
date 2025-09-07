import React, { useState } from "react";
import API, { setAuthToken } from "../api";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { username, password });
      const { token, role } = res.data;
      // backend might send user details; handle both shapes
      const user = res.data.user || { username, role };
      setAuthToken(token);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      dispatch(setAuth({ token, user }));
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card shadow">
          <div className="card-body">
            <h4 className="card-title mb-3">Login</h4>
            <form onSubmit={login}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input className="form-control" value={username} onChange={e=>setUsername(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
              </div>
              <button className="btn btn-primary w-100" type="submit">Login</button>
            </form>
            <div className="mt-3">
              <small>Sample admin: <strong>admin@example.com / Admin@123</strong></small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
