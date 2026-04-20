import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, adminOnly }) => {
  const { user } = useAuth();
  if (!user.token) return <Navigate to="/login" />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/tasks" />;
  return children;
};

export default ProtectedRoute;