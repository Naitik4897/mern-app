const Task = require("../models/Task");

// ✅ GET ALL TASKS - WITHOUT PAGINATION (simple list)
const getAllTasksNoPagination = async (req, res) => {
  try {
    const tasks = await Task.find().populate("createdBy", "name email");
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET ALL TASKS - WITH PAGINATION + SEARCH
const getAllTasksWithPagination = async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip  = (page - 1) * limit;
    const search = req.query.search || "";

    // Search filter on title or description
    const filter = search
      ? { title: { $regex: search, $options: "i" } }
      : {};

    const total = await Task.countDocuments(filter);
    const tasks = await Task.find(filter)
      .populate("createdBy", "name email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: tasks,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET SINGLE TASK
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("createdBy", "name email");
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, category, subcategory, isUrgent, isPublic } = req.body;

    const task = await Task.create({
      title, description, status, priority,
      category, subcategory,
      isUrgent, isPublic,
      createdBy: req.user.id,
    });

    res.status(201).json({ success: true, message: "Task created successfully", data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ UPDATE TASK
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    // Only creator or admin can update
    if (task.createdBy.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: "Task updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ DELETE TASK
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    // Only creator or admin can delete
    if (task.createdBy.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ GET TASKS BY CATEGORY (filter API example)
const getTasksByCategory = async (req, res) => {
  try {
    const tasks = await Task.find({ category: req.params.category });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllTasksNoPagination,
  getAllTasksWithPagination,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTasksByCategory,
};