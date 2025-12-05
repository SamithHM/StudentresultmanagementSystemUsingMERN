const router = require("express").Router();
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// GET ALL STUDENTS  (ADMIN ONLY)
router.get("/", auth("admin"), async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// GET SINGLE STUDENT
router.get("/:id", auth("admin"), async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json(student);
});

// ADD STUDENT
router.post("/", auth("admin"), async (req, res) => {
  const { name, usn, email, password, branch, semester } = req.body;

  const exists = await Student.findOne({ usn });
  if (exists) return res.status(400).json({ msg: "Student already exists" });

  const hashed = require("bcryptjs").hashSync(password, 10);

  const student = await Student.create({
    name,
    usn,
    email,
    password: hashed,
    branch,
    semester,
  });

  res.json({ msg: "Student added", student });
});

// UPDATE STUDENT
router.put("/:id", auth("admin"), async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(student);
});

// DELETE STUDENT
router.delete("/:id", auth("admin"), async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ msg: "Student deleted" });
});

module.exports = router;
