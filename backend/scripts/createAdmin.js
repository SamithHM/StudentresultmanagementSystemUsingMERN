// scripts/createAdmin.js

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
require("dotenv").config(); // to load MONGO_URI from .env

async function createAdmin() {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // 2. Define default admin credentials
    const username = "admin";          // change if you want
    const plainPassword = "admin123";  // change if you want

    // 3. Check if admin already exists
    const existing = await Admin.findOne({ username });
    if (existing) {
      console.log("⚠ Admin already exists:");
      console.log(`   Username: ${existing.username}`);
      console.log("No new admin created.");
      process.exit(0);
    }

    // 4. Hash password and create new admin
    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    await Admin.create({
      username,
      password: hashedPassword,
    });

    console.log("🎉 Admin user created successfully!");
    console.log("----- LOGIN DETAILS -----");
    console.log(`Username: ${username}`);
    console.log(`Password: ${plainPassword}`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
}

createAdmin();
