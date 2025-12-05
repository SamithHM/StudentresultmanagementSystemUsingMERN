const Student = require("../models/Student");

exports.getAllStudents = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};
