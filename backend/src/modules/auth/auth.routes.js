const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../../config/db");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
    try {
      const { name, age, address, mobile, email, password } = req.body;
  
      if (!name || !age || !address || !mobile || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }
  
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });
  
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }
  
      const hashed = await bcrypt.hash(password, 10);
  
      await prisma.user.create({
        data: {
          name,
          age: Number(age),
          address,
          mobile,
          email,
          password: hashed,
          role: "user",
        },
      });
  
      res.json({ message: "Registered successfully" });
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      res.status(500).json({ message: "Registration failed" });
    }
  });
  
  

// LOGIN
router.post("/login", async (req, res) => {
    try {
      const { email, password } = req.body;
  
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      const token = jwt.sign(
        { userId: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );
  
      res.json({ token, role: user.role });
  
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });

module.exports = router;
