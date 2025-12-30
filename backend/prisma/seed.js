const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Flash Hoodie",
        description: "Limited edition hoodie",
        price: 1999,
        total_stock: 50,
        sale_starts_at: new Date(Date.now() - 10 * 60 * 1000),
        sale_ends_at: new Date(Date.now() + 60 * 60 * 1000),
      },
      {
        name: "Street Tee",
        description: "Urban cotton t-shirt",
        price: 999,
        total_stock: 100,
        sale_starts_at: new Date(Date.now() - 5 * 60 * 1000),
        sale_ends_at: new Date(Date.now() + 30 * 60 * 1000),
      },
      {
        name: "Old Jacket",
        description: "Sale expired product",
        price: 2499,
        total_stock: 20,
        sale_starts_at: new Date(Date.now() - 2 * 60 * 60 * 1000),
        sale_ends_at: new Date(Date.now() - 60 * 60 * 1000),
      },
      {
        name: "Jogger Genis",
        description: "Limited edition pant",
        price: 4999,
        total_stock: 50,
        sale_starts_at: new Date(Date.now() - 10 * 60 * 1000),
        sale_ends_at: new Date(Date.now() + 60 * 60 * 1000),
      }
    ],
  });
}

main()
  .then(() => console.log("Seeding done"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
