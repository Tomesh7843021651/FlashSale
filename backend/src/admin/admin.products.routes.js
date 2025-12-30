const express = require("express");
const router = express.Router();
const prisma = require("../config/db");

router.post("/products", async (req, res) => { try{
  const {
    name,
    description,
    price,
    total_stock,
    sale_starts_at,
    sale_ends_at,
  } = req.body;

  if (
    !name ||
    !price ||
    !total_stock ||
    !sale_starts_at ||
    !sale_ends_at
  ) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price: Number(price),                 
        total_stock: Number(total_stock),
      sale_starts_at: new Date(sale_starts_at),
      sale_ends_at: new Date(sale_ends_at),
    },
  });

  res.json(product);} catch (err) {
    console.error("ADMIN PRODUCT CREATE ERROR:", err);
    res.status(500).json({ message: "Failed to create product" });
  }
});

module.exports = router;
