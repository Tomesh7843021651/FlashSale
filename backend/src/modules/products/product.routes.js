const express = require("express");
const router = express.Router();
const prisma = require("../../config/db");

router.get("/live", async (req, res) => {
    const now = new Date();
  
    const products = await prisma.product.findMany({
      where: {
        sale_starts_at: { lte: now },
        sale_ends_at: { gte: now },
      },
      include: {
        orders: {
          where: { status: "confirmed" },
          select: { quantity: true },
        },
      },
    });
  
    const response = products.map((p) => {
      const soldQty = p.orders.reduce((sum, o) => sum + o.quantity, 0);
      const liveStock = p.total_stock - soldQty;
      const percentSold = Math.round((soldQty / p.total_stock) * 100);
  
      return {
        id: p.id,
        name: p.name,
        description: p.description,
        price: p.price,
        total_stock: p.total_stock,
        live_stock: liveStock,
        percent_sold: percentSold,
        sale_ends_at: p.sale_ends_at,
      };
    });
  
    res.json(response);
  });

module.exports = router;
