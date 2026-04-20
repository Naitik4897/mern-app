import { useState, useEffect } from "react";
import API from "../api/axios";

const AdminPanel = () => {
  const [users, setUsers]     = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/auth/users");
        setUsers(res.data.data);
      } catch (error) {
        setMessage("❌ " + error.response?.data?.message);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div style={{ maxWidth: "700px", margin: "30px auto", padding: "0 20px" }}>
      <h2 style={{ textAlign: "center" }}>Admin Panel — All Users</h2>
      {message && <p style={{ textAlign: "center" }}>{message}</p>}

      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #333" }}>
            <th style={th}>Name</th>
            <th style={th}>Email</th>
            <th style={th}>Role</th>
            <th style={th}>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={td}>{u.name}</td>
              <td style={td}>{u.email}</td>
              <td style={td}>{u.role}</td>
              <td style={td}>{new Date(u.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const th = { padding: "10px", textAlign: "center" };
const td = { padding: "8px",  textAlign: "center" };

export default AdminPanel;