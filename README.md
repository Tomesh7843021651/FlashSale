# FlashSale Engine + Fair Checkout

## Overview
This project implements a **Flash Sale Engine** where users can buy limited-stock products during a sale window.  
Backend ensures **fair checkout, inventory holds, and prevents overselling**.  
Admin can monitor sales and create new products.  

---

## Tech Stack

### Backend
- Node.js + Express
- PostgreSQL (DB)
- Prisma ORM
- Redis (locking & concurrency)
- Docker (Redis container)
- Background job: auto expiry cleanup

### Frontend
- React + Vite
- TailwindCSS
- React Query
- Axios

---

## Features

### User Side
- Live storefront showing active sale products
- Countdown timer & live stock
- Buy → 2-min hold → Checkout
- Confirm order before expiry
- Automatic hold expiry & stock release

### Admin Side
- Metrics API: total holds, expired, confirmed, oversell blocked, stock per product
- Admin login/registration (authentication)
- Create new products via API
- Inventory events logging

### Extra Functionality
- Admin product creation (API-ready)
- Race-safe inventory hold with Redis locking
- Node version issue with Prisma manually resolved; fully functional

---

## Setup Instructions

### Backend
1. Navigate to `backend/`
2. Install dependencies:
   ```bash
   npm install
Create .env:

ini
Copy code
PORT=5000
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/flashsale"
Start Redis (Docker):

bash
Copy code
docker run -d -p 6379:6379 --name redis-flash redis
Sync database & seed:

bash
Copy code
npx prisma db push
node prisma/seed.js
Run server:

bash
Copy code
npm run dev
Frontend
Navigate to frontend/

Install dependencies:

bash
Copy code
npm install
Start dev server:

bash
Copy code
npm run dev
Open browser: http://localhost:5173

Folder Structure
lua
Copy code
FlashSale/
├── backend/
│   ├── src/
│   ├── prisma/
│   └── package.json
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
Concurrency & Locking
Redis used for product-level locking (SET NX PX)

Prevents overselling during simultaneous purchase attempts

Auto-expiry job releases stock after 2 minutes

Notes
All assignment points covered:

Live products, checkout, holds, auto-expiry, admin metrics

Extra functionality:

Admin can add products

Admin authentication

Prisma manual workaround due to Node version (Windows) — fully functional




 This README covers:
- Backend + Frontend tech  
- Features  
- Setup instructions  
- Concurrency & locking  
- Extra admin functionality  
- Notes about Prisma workaround  
