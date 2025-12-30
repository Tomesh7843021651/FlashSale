FlashSale Engine + Fair Checkout

Full-Stack Take-Home Assignment (Backend)

 Overview

This project implements a Flash Sale Engine that supports limited-stock sales with fair checkout, temporary inventory holds, and race-safe concurrency control.
It prevents overselling under high concurrency and provides an admin monitoring API for real-time visibility into stock, holds, and orders.

The backend is built using Node.js, Express, PostgreSQL, Prisma, and Redis.

 Tech Stack
Backend

Node.js + Express – REST API server

PostgreSQL – primary database

Prisma ORM – database modeling & queries

Redis – locking & concurrency control

Docker – Redis runtime

Node Cron (setInterval) – background expiry cleanup

 Project Structure
backend/
├── prisma/
│   ├── schema.prisma
│   └── seed.js
│
├── src/
│   ├── app.js
│   ├── server.js
│
│   ├── config/
│   │   ├── db.js
│   │   └── redis.js
│
│   ├── modules/
│   │   ├── products/
│   │   │   └── product.routes.js
│   │   ├── holds/
│   │   │   └── hold.routes.js
│   │   └── orders/
│   │       └── order.routes.js
│
│   ├── admin/
│   │   ├── admin.routes.js
│   │   └── admin.products.routes.js
│
│   └── jobs/
│       └── expiryCleanup.job.js
│
├── .env
├── package.json
└── README.md
 Setup Instructions
1️ Prerequisites

Node.js (v20.x)

PostgreSQL

Docker (for Redis)

2️ Clone Repository
git clone <repo-url>
cd backend

3️ Install Dependencies
npm install

4️ Environment Variables

Create .env file:

PORT=5000
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/flashsale"

5️ PostgreSQL Setup

Create database named: flashsale

Ensure PostgreSQL is running on port 5432

6️ Redis Setup (Docker)
docker run -d -p 6379:6379 --name redis-flash redis

7️ Database Sync (Prisma)
npx prisma db push


prisma db push is used instead of migrations due to Windows npx path issues.

8️ Seed Initial Data
node prisma/seed.js


Seeds:

2 active sale products

1 expired product

9️ Run Server
npm run dev


Server runs on:

http://localhost:5000

 Core System Flow
Inventory Hold Flow

User clicks Buy

Redis lock acquired (NX + TTL)

Sale window validated

Live stock calculated

Pending order created (2-minute hold)

Inventory event logged

Lock released

Race Safety

Redis ensures only one hold per product at a time

Prevents overselling under concurrent requests

 Automatic Expiry Cleanup

Background job runs every 30 seconds

Finds expired pending orders

Marks them expired

Releases stock

Logs inventory events

 Concurrency & Locking Strategy

Redis SET NX PX used for product-level locks

Lock TTL: 5 seconds

Prevents race conditions during stock reservation

Safe unlock using lock value comparison

 API Endpoints
Public APIs
Get Live Products
GET /api/products/live

Create Inventory Hold
POST /api/holds

{
  "productId": 1,
  "email": "user@mail.com",
  "qty": 1
}

Confirm Order
POST /api/orders/:id/confirm

Admin APIs
Admin Metrics
GET /api/admin/metrics


Includes:

Total holds created

Holds expired

Confirmed orders

Oversell attempts blocked

Stock remaining per product

Admin Create Product (Bonus)
POST /api/admin/products

{
  "name": "New Hoodie",
  "description": "Limited drop",
  "price": 1999,
  "total_stock": 50,
  "sale_starts_at": "2025-01-01T10:00:00Z",
  "sale_ends_at": "2025-01-01T12:00:00Z"
}


Admin UI is API-ready but not implemented as it was outside core scope.

 Inventory Events

All stock changes are logged in inventory_events:

hold_created

hold_released

order_confirmed

oversell_blocked

This enables accurate metrics and auditing.

 Assumptions & Tradeoffs

Polling used instead of WebSockets (simplicity)

Admin product UI skipped (API implemented)

Redis used only for locking (not caching)

Prisma db push used due to Windows npx issue

Authentication not implemented (out of scope)

 Features Completed

✔ Race-safe inventory holds

✔ Fair checkout with expiry

✔ Automatic stock restoration

✔ Admin metrics dashboard API

✔ Oversell prevention

✔ Clean modular architecture

 Future Enhancements

WebSocket/SSE for live stock updates

Admin authentication & RBAC

Rate limiting / anti-bot protection

Payment gateway integration