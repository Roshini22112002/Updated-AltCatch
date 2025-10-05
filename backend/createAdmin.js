// const mongoose = require("mongoose");
// const Admin = require("./Models/adminData.js"); // adjust the path if needed
// require("dotenv").config();

// const MONGO_URL = process.env.MONGO_URL;

// mongoose
//   .connect(MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// const createAdmin = async () => {
//   try {
//     const admin = new Admin({
//       email: "superadmin@gmail.com",
//       password: "admin@123", // plain text, schema will hash it
//     });

//     await admin.save();
//     console.log("Admin created successfully!");
//   } catch (err) {
//     console.error("Error creating admin:", err.message);
//   } finally {
//     mongoose.disconnect();
//   }
// };

// createAdmin();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./Models/adminData.js"); // adjust path if needed

mongoose.connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("✅ MongoDB connected");

    const plainPassword = "Admin@123"; // new password
    const hashedPassword = await bcrypt.hash(plainPassword, 10); // hash once

    const newAdmin = new Admin({
      email: "admin@gmail.com",
      password: hashedPassword
    });

    await newAdmin.save();
    console.log("✅ New Admin Created Successfully!");
    console.log("Email:", newAdmin.email);
    console.log("Password:", plainPassword, "(hashed in DB)");

    mongoose.connection.close();
  })
  .catch((err) => console.error("❌ MongoDB error:", err));
