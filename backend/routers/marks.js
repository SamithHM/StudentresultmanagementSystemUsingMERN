const router = require("express").Router();
const Marks = require("../models/Marks");
const auth = require("../middleware/auth");

// ADD MARKS (ADMIN ONLY)
router.post("/", auth("admin"), async (req, res) => {
  const { studentId, subject, marks } = req.body;

  // BACKEND VALIDATION → ENFORCE 0–30
  if (marks < 0 || marks > 30) {
    return res.status(400).json({ msg: "Marks must be between 0 and 30" });
  }

  await Marks.create({ studentId, subject, marks });
  res.json({ msg: "Marks added successfully" });
});


// GET MARKS (ADMIN OR STUDENT)
router.get("/:studentId", auth(), async (req, res) => {
  const tokenData = req.user; // decoded JWT { id, role }

  // If student → allow only their own marks
  if (tokenData.role === "student") {
    if (tokenData.id !== req.params.studentId) {
      return res.status(403).json({ msg: "Access Denied" });
    }
  }

  // If admin → allow any student's marks
  const marks = await Marks.find({ studentId: req.params.studentId });
  res.json(marks);
});

// UPDATE MARKS (ADMIN ONLY)
router.put("/:id", auth("admin"), async (req, res) => {
  const updated = await Marks.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// DELETE MARKS (ADMIN ONLY)
router.delete("/:id", auth("admin"), async (req, res) => {
  await Marks.findByIdAndDelete(req.params.id);
  res.json({ msg: "Marks deleted" });
});

module.exports = router;
