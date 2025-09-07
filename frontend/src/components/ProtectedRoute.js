import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const auth = useSelector(s => s.auth);
  if (!auth || !auth.token) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(auth.user.role)) return <div className="alert alert-danger">Access denied</div>;
  return children;
}
