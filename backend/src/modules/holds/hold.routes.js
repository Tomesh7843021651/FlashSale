const express = require("express");
const router = express.Router();
const prisma = require("../../config/db");
const redis = require("../../config/redis");
const socket = require("../../socket");

router.post("/", async (req, res) => {
  const { productId, email, qty } = req.body;

  if (!productId || !email || !qty) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const lockKey = `lock:product:${productId}`;
  const lockValue = Date.now().toString();

  try {
    // acquire lock (5 sec)
    const lock = await redis.set(lockKey, lockValue, {
      NX: true,
      PX: 5000,
    });

    if (!lock) {
      return res.status(429).json({ message: "Try again" });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        orders: {
          where: { status: { in: ["pending", "confirmed"] } },
        },
      },
    });

    const now = new Date();
    if (now < product.sale_starts_at || now > product.sale_ends_at) {
      return res.status(400).json({ message: "Sale not active" });
    }

    const reserved = product.orders.reduce(
      (sum, o) => sum + o.quantity,
      0
    );

    const liveStock = product.total_stock - reserved;

    if (liveStock < qty) {
        await prisma.inventoryEvent.create({
          data: {
            product_id: productId,
            type: "oversell_blocked",
            delta: 0,
            metadata: { requestedQty: qty },
          },
        });
      
        return res.status(400).json({ message: "Insufficient stock" });
      }

    const holdExpiresAt = new Date(Date.now() + 2 * 60 * 1000);

    const order = await prisma.order.create({
      data: {
        userId: 1, // <-- must be a real user ID
        product_id: 1,
        customer_email: "test@mail.com",
        quantity: 1,
        status: "pending",
        hold_expires_at: new Date(Date.now() + 2 * 60 * 1000), // 2 minutes from now
      }
    });
    

    await prisma.inventoryEvent.create({
      data: {
        product_id: productId,
        type: "hold_created",
        delta: -qty,
        metadata: { orderId: order.id },
      },
    });

    res.json({
      orderId: order.id,
      hold_expires_at: holdExpiresAt,
      // live_stock: liveStock - qty,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  } finally {
    // release lock
    const currentValue = await redis.get(lockKey);
    if (currentValue === lockValue) {
      await redis.del(lockKey);
    }
  }
});

module.exports = router;
