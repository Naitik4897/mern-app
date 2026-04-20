const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String },
  status:      { type: String, enum: ["todo", "in-progress", "done"], default: "todo" },
  priority:    { type: String, enum: ["low", "medium", "high"], default: "low" },
  // dependency dropdown - category & subcategory
  category:    { type: String },
  subcategory: { type: String },
  // checkbox fields
  isUrgent:    { type: Boolean, default: false },
  isPublic:    { type: Boolean, default: false },
  // who created
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);