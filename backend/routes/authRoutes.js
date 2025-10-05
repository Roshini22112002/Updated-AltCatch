// const express = require("express");
// const router = express.Router();
// const { OAuth2Client } = require('google-auth-library');
// const User = require("../Models/userData.js");
// const Admin = require("../Models/adminData.js");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// router.post("/user/register", async (req, res) => {
//     const { name, email, password, phone, location } = req.body;
  
//     try {
//       const existingUser = await User.findOne({ email });
//       if (existingUser) 
//         return res.status(400).json({ message: "User already exists" });
  
//       const newUser = new User({ name, email, password, phone, location });
//       await newUser.save();
  
//       const token = jwt.sign({ id: newUser._id, role: "user" }, "YOUR_SECRET_KEY", { expiresIn: "1d" });
  
//       res.status(201).json({ message: "Registration successful", usertoken: token });
//     } catch (err) {
//       console.error(err);
//       res.status(500).json({ message: "Server error" });
//     }
//   });
// router.post("/user/login", async (req, res) => {
//   const { email, password } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (!user) return res.status(401).json({ message: "Invalid email or password" });

//     const isMatch = await user.comparePassword(password);
//     if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

//     const token = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.json({ usertoken: token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// router.post("/admin/login", async (req, res) => {
  
//     const { email, password } = req.body;
//     try {
//     const admin = await Admin.findOne({ email });
//     if (!admin) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }

//     const isMatch = await bcrypt.compare(password, admin.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Invalid email or password" });
//     }
//     const token=jwt.sign({id:admin._id,role:"admin"},process.env.JWT_SECRET,{expiresIn:"1d"})
//     res.json({admintoken:token,message: " Admin login successful" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });
// router.post('/google-login', async (req, res) => {
//   const { token } = req.body;

//   try {
//     // Verify Google token
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     const email = payload.email;
//     const name = payload.name;

//     // Check if user exists in DB
//     let user = await User.findOne({ email }) || await Admin.findOne({ email });
//     let role = 'user';

//     if (!user) {
//       // If not exists, create user automatically
//       user = await User.create({ email, name, password: "google-oauth" });
//     }

//     if (await Admin.findOne({ email })) role = 'admin';

//     // Generate JWT
//     const jwtToken = jwt.sign(
//       { id: user._id, role },
//       process.env.JWT_SECRET,
//       { expiresIn: '1d' }
//     );

//     res.json({ token: jwtToken, role });

//   } catch (err) {
//     console.error(err);
//     res.status(400).json({ message: "Google login failed" });
//   }
// });

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const { OAuth2Client } = require("google-auth-library");
// const User = require("../Models/userData.js");
// const Admin = require("../Models/adminData.js");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");

// // Initialize Google OAuth client
// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ===================== User Registration =====================
// router.post("/user/register", async (req, res) => {
//   const { name, email, password, phone, location } = req.body;

//   try {
//     const existingUser = await User.findOne({ email });
//     if (existingUser)
//       return res.status(400).json({ message: "User already exists" });

//     // Hash the password before saving
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,
//       phone,
//       location,
//     });

//     await newUser.save();

//     const token = jwt.sign(
//       { id: newUser._id, role: "user" },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.status(201).json({ message: "Registration successful", usertoken: token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ===================== User Login =====================
// router.post("/user/login", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await User.findOne({ email });
//     if (!user)
//       return res.status(401).json({ message: "Invalid email or password" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Invalid email or password" });

//     const token = jwt.sign(
//       { id: user._id, role: "user" },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({ usertoken: token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ===================== Admin Login =====================
// router.post("/admin/login", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const admin = await Admin.findOne({ email });
//     if (!admin)
//       return res.status(401).json({ message: "Invalid email or password" });

//     const isMatch = await bcrypt.compare(password, admin.password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Invalid email or password" });

//     const token = jwt.sign(
//       { id: admin._id, role: "admin" },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({ admintoken: token, message: "Admin login successful" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ===================== Google OAuth Login (Users Only) =====================
// router.post("/google-login", async (req, res) => {
//   const { token } = req.body;

//   try {
//     // Verify Google token
//     const ticket = await client.verifyIdToken({
//       idToken: token,
//       audience: process.env.GOOGLE_CLIENT_ID,
//     });

//     const payload = ticket.getPayload();
//     const email = payload.email;
//     const name = payload.name;

//     // Check if email exists in Admin collection
//     const isAdmin = await Admin.findOne({ email });
//     if (isAdmin) {
//       return res
//         .status(403)
//         .json({ message: "Google login is not allowed for admin accounts" });
//     }

//     // Check if user exists
//     let user = await User.findOne({ email });

//     if (!user) {
//       // Create new user with default phone and location
//       user = await User.create({
//         email,
//         name,
//         password: "google-oauth",
//         phone: "Not Provided",
//         location: "Not Provided",
//       });
//     }

//     // Generate JWT
//     const jwtToken = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });

//     res.json({ token: jwtToken, role: "user" });
//   } catch (err) {
//     console.error(err);
//     res.status(400).json({ message: "Google login failed" });
//   }
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const { OAuth2Client } = require("google-auth-library");
const User = require("../Models/userData.js");
const Admin = require("../Models/adminData.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Google OAuth client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ===================== User Registration =====================
router.post("/user/register", async (req, res) => {
  try {
    const { name, email, password, phone, location } = req.body;


    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash password
    

    // Create new user
    const newUser = new User({
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      phone: phone.trim(),
      location: location.trim(),
    });

    await newUser.save();

    // Generate JWT
    const token = jwt.sign({ id: newUser._id, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(201).json({ message: "Registration successful", usertoken: token });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===================== User Login =====================
router.post("/user/login", async (req, res) => {
  try {
    const { email, password } = req.body;
   
    
    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    console.log("User found:", user ? "Yes" : "No");

    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    // Compare password
    const isMatch = await user.comparePassword(password);
    console.log("Password match:", isMatch);

    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ usertoken: token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===================== Admin Login =====================
router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;

    try {
      const admin = await Admin.findOne({ email });
      if (!admin)
        return res.status(401).json({ message: "Invalid email or password" });
  
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch)
        return res.status(401).json({ message: "Invalid email or password" });
  
      const token = jwt.sign(
        { id: admin._id, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );
  
      res.json({ admintoken: token, message: "Admin login successful" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
});

// ===================== Google OAuth Login (Users Only) =====================
router.post("/google-login", async (req, res) => {
  const { token } = req.body;

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const email = payload.email.toLowerCase();
    const name = payload.name;

    const isAdmin = await Admin.findOne({ email });
    if (isAdmin) return res.status(403).json({ message: "Google login not allowed for admin accounts" });

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        email,
        name,
        password: "google-oauth",
        phone: "Not Provided",
        location: "Not Provided",
      });
    }

    const jwtToken = jwt.sign({ id: user._id, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token: jwtToken, role: "user" });
  } catch (err) {
    console.error("Google login error:", err);
    res.status(400).json({ message: "Google login failed" });
  }
});

module.exports = router;
