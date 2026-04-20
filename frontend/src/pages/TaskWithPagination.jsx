import { useState, useEffect } from "react";
import API from "../api/axios";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../context/AuthContext";

const TasksWithPagination = () => {
  const [tasks, setTasks]           = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage]             = useState(1);
  const [search, setSearch]         = useState("");
  const [editData, setEditData]     = useState(null);
  const [message, setMessage]       = useState("");
  const { user }                    = useAuth();

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks?page=${page}&limit=5&search=${search}`);
      setTasks(res.data.data);
      setPagination(res.data.pagination);
    } catch (error) {
      setMessage("❌ Failed to load tasks");
    }
  };

  useEffect(() => { fetchTasks(); }, [page, search]);

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setMessage("✅ Task deleted");
      fetchTasks();
    } catch (error) {
      setMessage("❌ " + error.response?.data?.message);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px" }}>
      <h2 style={{ textAlign: "center" }}>Tasks — Paginated & Searchable</h2>
      {message && <p style={{ textAlign: "center" }}>{message}</p>}

      {/* Form */}
      <TaskForm
        editData={editData}
        onSuccess={() => { setEditData(null); fetchTasks(); }}
      />

      {/* Search */}
      <div style={{ textAlign: "center", marginBottom: "15px" }}>
        <input
          placeholder="Search by title..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          style={{ padding: "8px", width: "300px", border: "1px solid #ccc" }}
        />
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #333" }}>
            <th style={th}>Title</th>
            <th style={th}>Status</th>
            <th style={th}>Priority</th>
            <th style={th}>Category</th>
            <th style={th}>Subcategory</th>
            <th style={th}>Urgent</th>
            <th style={th}>Public</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={td}>{task.title}</td>
              <td style={td}>{task.status}</td>
              <td style={td}>{task.priority}</td>
              <td style={td}>{task.category}</td>
              <td style={td}>{task.subcategory}</td>
              <td style={td}>{task.isUrgent ? "Yes" : "No"}</td>
              <td style={td}>{task.isPublic ? "Yes" : "No"}</td>
              <td style={td}>
                <button onClick={() => setEditData(task)} style={actBtn}>Edit</button>
                {" "}
                {user.role === "admin" && (
                  <button onClick={() => handleDelete(task._id)} style={actBtn}>Delete</button>
                )}
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr><td colSpan="8" style={{ padding: "20px", textAlign: "center", color: "#999" }}>No tasks found</td></tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ textAlign: "center", marginTop: "20px", display: "flex", justifyContent: "center", gap: "12px", alignItems: "center" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)} style={actBtn}>← Prev</button>
        <span>Page {pagination.page} of {pagination.totalPages}</span>
        <button disabled={page === pagination.totalPages} onClick={() => setPage(page + 1)} style={actBtn}>Next →</button>
        <span style={{ color: "#666" }}>Total: {pagination.total}</span>
      </div>
    </div>
  );
};

const th  = { padding: "10px", textAlign: "center" };
const td  = { padding: "8px", textAlign: "center" };
const actBtn = { padding: "4px 12px", cursor: "pointer", border: "1px solid #999", background: "#007bff", color: "#fff" };

export default TasksWithPagination;