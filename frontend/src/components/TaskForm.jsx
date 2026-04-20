import { useState, useEffect } from "react";
import API from "../api/axios";

const categoryOptions = {
  Work:     ["Meeting", "Report", "Review"],
  Personal: ["Exercise", "Shopping", "Reading"],
  Learning: ["React", "Node", "MongoDB"],
};

const defaultForm = {
  title: "", description: "", status: "todo", priority: "low",
  category: "", subcategory: "", isUrgent: false, isPublic: false,
};

const TaskForm = ({ editData, onSuccess }) => {
  const [form, setForm]       = useState(defaultForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editData) {
      // Fill form with edit data but remove _id so it creates a new entry
      const { _id, createdBy, createdAt, updatedAt, __v, ...rest } = editData;
      setForm(rest);
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "category" ? { subcategory: "" } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Always POST — create new entry even when editing
      await API.post("/tasks", form);
      setMessage(editData ? "✅ Task copied as new entry" : "✅ Task created successfully");
      setForm(defaultForm);
      onSuccess();
    } catch (error) {
      setMessage("❌ " + (error.response?.data?.message || "Error"));
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginBottom: "30px" }}>
      <form onSubmit={handleSubmit} style={{ width: "420px" }}>
        <h3 style={{ textAlign: "center" }}>{editData ? "Copy as New Task" : "Create Task"}</h3>
        {message && <p style={{ textAlign: "center" }}>{message}</p>}

        <input name="title" placeholder="Title" value={form.title}
          onChange={handleChange} required style={inp} />

        <textarea name="description" placeholder="Description" value={form.description}
          onChange={handleChange} style={inp} rows={3} />

        <select name="status" value={form.status} onChange={handleChange} style={inp}>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select name="priority" value={form.priority} onChange={handleChange} style={inp}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {/* Dependency Dropdown - Category */}
        <select name="category" value={form.category} onChange={handleChange} style={inp}>
          <option value="">Select Category</option>
          {Object.keys(categoryOptions).map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        {/* Dependency Dropdown - Subcategory */}
        {form.category && (
          <select name="subcategory" value={form.subcategory} onChange={handleChange} style={inp}>
            <option value="">Select Subcategory</option>
            {categoryOptions[form.category].map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        )}

        {/* Checkboxes */}
        <label style={{ display: "block", margin: "8px 0" }}>
          <input type="checkbox" name="isUrgent" checked={form.isUrgent} onChange={handleChange} />
          {" "} Mark as Urgent
        </label>
        <label style={{ display: "block", margin: "8px 0" }}>
          <input type="checkbox" name="isPublic" checked={form.isPublic} onChange={handleChange} />
          {" "} Make Public
        </label>

        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <button type="submit" style={btn}>
            {editData ? "Save as New Task" : "Create Task"}
          </button>
        </div>
      </form>
    </div>
  );
};

const inp = { display: "block", width: "100%", margin: "6px 0", padding: "8px", boxSizing: "border-box", border: "1px solid #ccc" };


const btn    = { padding: "8px 24px", cursor: "pointer", border: "1px solid #999", color: "#fff", background: "#007bff" };

export default TaskForm;