const express = require("express");
const router = express.Router();
const {
  getAllTasksNoPagination,
  getAllTasksWithPagination,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTasksByCategory,
} = require("../controllers/taskController");
const { protect, adminOnly } = require("../middleware/auth");

// GET without pagination
router.get("/all", protect, getAllTasksNoPagination);

// GET with pagination + search  (?page=1&limit=5&search=fix)
router.get("/", protect, getAllTasksWithPagination);

// GET by category filter
router.get("/category/:category", protect, getTasksByCategory);

// GET single
router.get("/:id", protect, getTaskById);

// POST create
router.post("/", protect, createTask);

// PUT update
router.put("/:id", protect, updateTask);

// DELETE - admin only
router.delete("/:id", protect, deleteTask);

module.exports = router;