// Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm]       = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const { login }             = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      login(res.data);
      navigate("/tasks");
    } catch (error) {
      setMessage("❌ " + error.response?.data?.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div style={{ width: "360px" }}>
        <h2 style={{ textAlign: "center" }}>Login</h2>
        {message && <p style={{ textAlign: "center" }}>{message}</p>}
        <input placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp} />
        <input type="password" placeholder="Password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} style={inp} />
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <button onClick={handleSubmit} style={btn}>Login</button>
        </div>
        <p style={{ textAlign: "center" }}>No account? <Link to="/register">Register</Link></p>
      </div>
    </div>
  );
};

const inp = { display: "block", width: "100%", margin: "8px 0", padding: "8px", boxSizing: "border-box", border: "1px solid #ccc" };

const btn    = { padding: "8px 24px", cursor: "pointer", border: "1px solid #999", color: "#fff", background: "#007bff" };

export default Login;