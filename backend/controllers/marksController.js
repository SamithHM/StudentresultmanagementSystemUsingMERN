const Marks = require("../models/Marks");

exports.addMarks = async (req, res) => {
  const { studentId, subject, marks } = req.body;
  await Marks.create({ studentId, subject, marks });
  res.json({ msg: "Marks added" });
};
