import { useState, useEffect } from "react";
import API from "../api/axios";
import TaskForm from "../components/TaskForm";

const TasksWithoutPagination = () => {
  const [tasks, setTasks]       = useState([]);
  const [search, setSearch]     = useState("");
  const [editData, setEditData] = useState(null);
  const [message, setMessage]   = useState("");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks/all");
      setTasks(res.data.data);
    } catch (error) {
      setMessage("❌ Failed to load tasks");
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  // Frontend-side search filter
  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setMessage("✅ Deleted");
      fetchTasks();
    } catch (error) {
      setMessage("❌ " + error.response?.data?.message);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px" }}>
      <h2 style={{ textAlign: "center" }}>All Tasks — No Pagination (Frontend Search)</h2>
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
          onChange={(e) => setSearch(e.target.value)}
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
          {filtered.map((task) => (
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
                <button onClick={() => handleDelete(task._id)} style={actBtn}>Delete</button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan="8" style={{ padding: "20px", textAlign: "center", color: "#999" }}>No tasks found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const th     = { padding: "10px", textAlign: "center" };
const td     = { padding: "8px",  textAlign: "center" };
const actBtn = { padding: "4px 12px", cursor: "pointer", border: "1px solid #999", background: "#007bff", color: "#fff" };

export default TasksWithoutPagination;