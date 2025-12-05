const Admin = require("../models/Admin");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// --------------------- ADMIN LOGIN ---------------------
exports.adminLogin = async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(400).json({ msg: "Invalid credentials" });

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.status(400).json({ msg: "Invalid credentials" });

  const token = jwt.sign(
    { id: admin._id, role: "admin" },
    process.env.JWT_SECRET
  );

  res.json({ token });
};

// --------------------- STUDENT LOGIN ---------------------
// Student Login with "Not Registered" Handling
exports.studentLogin = async (req, res) => {
  const { usn, password } = req.body;

  const student = await Student.findOne({ usn });

  // CASE 1: USN DOES NOT EXIST → Student deleted OR never added
  if (!student) {
    return res.status(400).json({
      msg: "You are not registered as a student. Contact admin."
    });
  }

  // CASE 2: USN exists but password wrong
  const match = await bcrypt.compare(password, student.password);
  if (!match) {
    return res.status(400).json({ msg: "Invalid credentials" });
  }

  // CASE 3: Successful Login
  const token = jwt.sign(
    { id: student._id, role: "student" },
    process.env.JWT_SECRET
  );

  res.json({ token });
};

