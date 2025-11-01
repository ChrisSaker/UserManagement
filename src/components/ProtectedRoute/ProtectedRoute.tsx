import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import type { JSX } from "react";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { token, expiresIn, logout } = useAuthStore();

  const isExpired = expiresIn && Date.now() / 1000 > expiresIn;

  if (!token || isExpired) {
    logout();
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
