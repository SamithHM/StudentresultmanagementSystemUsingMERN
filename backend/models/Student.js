const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  usn: { type: String, unique: true },
  password: String,
  email: String,
  branch: String,
  semester: Number
});

module.exports = mongoose.model("Student", studentSchema);
