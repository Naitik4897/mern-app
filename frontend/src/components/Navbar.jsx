import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px 20px", display: "flex", gap: "15px", alignItems: "center", borderBottom: "1px solid #ccc" }}>
      <span style={{ fontWeight: "bold" }}>TaskApp</span>
      <Link to="/tasks">Tasks (Paginated)</Link>
      <Link to="/tasks-all">Tasks (All)</Link>
      {user.role === "admin" && <Link to="/admin">Admin</Link>}
      <span style={{ color: "#666", marginLeft: "auto" }}>Hi, {user.name}</span>
      <button onClick={handleLogout} style={btn}>Logout</button>
    </nav>
  );
};

const btn = { padding: "5px 12px", cursor: "pointer", border: "1px solid #999" };

export default Navbar;