const prisma = require("../config/db");

async function cleanupExpiredHolds() {
  const now = new Date();

  const expiredOrders = await prisma.order.findMany({
    where: {
      status: "pending",
      hold_expires_at: { lt: now },
    },
  });

  for (const order of expiredOrders) {
    await prisma.order.update({
      where: { id: order.id },
      data: { status: "expired" },
    });

    await prisma.inventoryEvent.create({
      data: {
        product_id: order.product_id,
        type: "hold_released",
        delta: order.quantity,
        metadata: { orderId: order.id },
      },
    });
  }

  if (expiredOrders.length) {
    console.log(`Expired ${expiredOrders.length} holds`);
  }
}

module.exports = cleanupExpiredHolds;
