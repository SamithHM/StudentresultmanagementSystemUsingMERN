const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const bcrypt = require("bcryptjs");

const authRoutes = require("./routers/auth");
const studentRoutes = require("./routers/student");
const marksRoutes = require("./routers/marks");

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

// Default admin
async function createAdmin() {
  const exists = await Admin.findOne({ username: "admin" });
  if (!exists) {
    const hashed = await bcrypt.hash("admin123", 10);
    await Admin.create({ username: "admin", password: hashed });
    console.log("Default admin created → admin / admin123");
  }
}
createAdmin();

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/marks", marksRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
