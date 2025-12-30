// const express = require("express");
// const router = express.Router();
// const prisma = require("../../config/db");

// router.post("/:id/confirm", async (req, res) => {
//   const orderId = Number(req.params.id);
//   const now = new Date();

//   const order = await prisma.order.findUnique({
//     where: { id: orderId },
//   });

//   if (!order) {
//     return res.status(404).json({ message: "Order not found" });
//   }

//   if (order.status !== "pending") {
//     return res.status(400).json({ message: "Order not pending" });
//   }

//   if (now > order.hold_expires_at) {
//     await prisma.order.update({
//       where: { id: orderId },
//       data: { status: "expired" },
//     });

//     await prisma.inventoryEvent.create({
//       data: {
//         product_id: order.product_id,
//         type: "hold_released",
//         delta: order.quantity,
//         metadata: { orderId },
//       },
//     });

//     return res.status(400).json({ message: "Hold expired" });
//   }

//   await prisma.order.update({
//     where: { id: orderId },
//     data: { status: "confirmed" },
//   });

//   await prisma.inventoryEvent.create({
//     data: {
//       product_id: order.product_id,
//       type: "order_confirmed",
//       delta: 0,
//       metadata: { orderId },
//     },
//   });

//   res.json({ message: "Order confirmed" });
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const prisma = require("../../config/db");

// GET order by ID
router.get("/:id", async (req, res) => { try{
  const orderId = Number(req.params.id);
  if (!orderId || isNaN(orderId)) {
    return res.status(400).json({ message: "Invalid order id" });
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      product: true, // include product details
    },
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }


   // ⏱️ AUTO-EXPIRE
   if (
    order.status === "pending" &&
    new Date() > order.hold_expires_at
  ) {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "expired" },
    });

    await prisma.inventoryEvent.create({
      data: {
        product_id: order.product_id,
        type: "hold_released",
        delta: order.quantity,
        metadata: { orderId },
      },
    });

    return res.status(400).json({ message: "Hold expired" });
  }

  res.json(order);
  console.log("Order ID param:", req.params.id);
} catch (err) {
  next(err);
}
});

// POST /:id/confirm already exists
router.post("/:id/confirm", async (req, res) => {
  const orderId = Number(req.params.id);
  const now = new Date();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  if (order.status !== "pending") {
    return res.status(400).json({ message: "Order not pending" });
  }

  if (now > order.hold_expires_at) {
    await prisma.order.update({
      where: { id: orderId },
      data: { status: "expired" },
    });

    await prisma.inventoryEvent.create({
      data: {
        product_id: order.product_id,
        type: "hold_released",
        delta: order.quantity,
        metadata: { orderId },
      },
    });

    return res.status(400).json({ message: "Hold expired" });
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: "confirmed" },
  });

  await prisma.inventoryEvent.create({
    data: {
      product_id: order.product_id,
      type: "order_confirmed",
      delta: 0,
      metadata: { orderId },
    },
  });

  res.json({ message: "Order confirmed" });
});

module.exports = router;
