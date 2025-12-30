const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// =====================
// Global Middlewares
// =====================
app.use(cors());
app.use(express.json());

// =====================
// Routes Imports
// =====================
const authRoutes = require("./modules/auth/auth.routes");
const productRoutes = require("./modules/products/product.routes");
const holdRoutes = require("./modules/holds/hold.routes");
const orderRoutes = require("./modules/orders/order.routes");

// Admin
// const adminAuth = require("./middlewares/auth.middleware");
const adminAuth = require("./admin/admin.middleware");
const adminRoutes = require("./admin/admin.routes");
const adminProductRoutes = require("./admin/admin.products.routes");

// =====================
// Public Routes
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/holds", holdRoutes);
app.use("/api/orders", orderRoutes);

// =====================
// Admin Protected Routes
// =====================
app.use("/api/admin", adminAuth, adminRoutes);
app.use("/api/admin", adminAuth, adminProductRoutes);

// =====================
// Error Handler
// =====================
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

module.exports = app;
