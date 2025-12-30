const express = require("express");
const router = express.Router();
const prisma = require("../config/db");

router.get("/metrics", async (req, res) => {
  const [
    totalHolds,
    expiredHolds,
    confirmedOrders,
    oversellBlocked,
    products,
  ] = await Promise.all([
    prisma.inventoryEvent.count({ where: { type: "hold_created" } }),
    prisma.order.count({ where: { status: "expired" } }),
    prisma.order.count({ where: { status: "confirmed" } }),
    prisma.inventoryEvent.count({ where: { type: "oversell_blocked" } }),
    prisma.product.findMany({
      include: {
        orders: {
          where: { status: { in: ["pending", "confirmed"] } },
          select: { quantity: true },
        },
      },
    }),
  ]);

  const stockPerProduct = products.map((p) => {
    const reserved = p.orders.reduce((sum, o) => sum + o.quantity, 0);
    return {
      productId: p.id,
      name: p.name,
      total_stock: p.total_stock,
      live_stock: p.total_stock - reserved,
    };
  });

  res.json({
    total_holds_created: totalHolds,
    holds_expired: expiredHolds,
    confirmed_orders: confirmedOrders,
    oversell_attempts_blocked: oversellBlocked,
    stock_remaining_per_product: stockPerProduct,
  });
});

module.exports = router;
