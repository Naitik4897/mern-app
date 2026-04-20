// Register.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

const Register = () => {
  const [form, setForm]       = useState({ name: "", email: "", password: "", role: "user" });
  const [message, setMessage] = useState("");
  const navigate              = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (error) {
      setMessage("❌ " + error.response?.data?.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div style={{ width: "360px" }}>
        <h2 style={{ textAlign: "center" }}>Register</h2>
        {message && <p style={{ textAlign: "center" }}>{message}</p>}
        <input placeholder="Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} style={inp} />
        <input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} />
        <input type="password" placeholder="Password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} style={inp} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={inp}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <button onClick={handleSubmit} style={btn}>Register</button>
        </div>
        <p style={{ textAlign: "center" }}>Have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
};

const inp = { display: "block", width: "100%", margin: "8px 0", padding: "8px", boxSizing: "border-box", border: "1px solid #ccc" };

const btn    = { padding: "8px 24px", cursor: "pointer", border: "1px solid #999", color: "#fff", background: "#007bff" };

export default Register;