const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  listId: mongoose.Schema.Types.ObjectId,
  boardId: mongoose.Schema.Types.ObjectId,
  assignedTo: [mongoose.Schema.Types.ObjectId],
  order: Number
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);