const mongoose = require("mongoose");

const listSchema = new mongoose.Schema({
  title: String,
  boardId: mongoose.Schema.Types.ObjectId,
  order: Number
});

module.exports = mongoose.model("List", listSchema);