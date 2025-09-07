import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import { setAuthToken } from "../api";

export default function Navbar() {
  const auth = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const doLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthToken(null);
    dispatch(logout());
    nav("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">StudentMS</Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto">
            {auth && auth.token && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/">Dashboard</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/students">Students</Link></li>
              </>
            )}
          </ul>
          <ul className="navbar-nav ms-auto">
            {!auth || !auth.token ? (
              <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
            ) : (
              <>
                <li className="nav-item nav-link text-white">Hi, {auth.user?.name || auth.user?.username}</li>
                <li className="nav-item"><button className="btn btn-sm btn-light" onClick={doLogout}>Logout</button></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
