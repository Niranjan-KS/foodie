# Foodie — Full-Stack Food Delivery Application

Foodie is a complete academic/demo food-delivery application with a React + TypeScript frontend, an Express + TypeScript REST API, and MongoDB persistence. Customers can register, browse restaurants and menus, maintain a server-backed cart, apply vouchers, complete a safe simulated payment, track orders, and edit food quantities during a server-enforced two-minute window. Administrators can demonstrate restaurant, menu, voucher, and order CRUD.

## Technology stack

- Frontend: React 18, Vite, TypeScript, React Router, Axios, Context API, Lucide icons, Sonner toasts, responsive CSS
- Backend: Node.js, Express, TypeScript, Mongoose, bcryptjs, JWT, express-validator, Helmet, CORS, Morgan
- Database: MongoDB

## Architecture

```text
React UI → Axios services → REST route → validator/auth middleware
                                    → controller → service → Mongoose → MongoDB
```

The backend—not the browser—is authoritative for food availability, unit prices, restaurant consistency, voucher eligibility, taxes, delivery charges, totals, and the two-minute modification deadline. Order items snapshot names and prices so order history remains meaningful after catalogue changes.

## Folder structure

```text
frontend/src/
  api/ components/ context/ pages/ services/ styles/ types/ utils/
backend/src/
  config/ controllers/ middleware/ models/ routes/ seed/ services/ types/ utils/ validators/
backend/requests.http
```

## Prerequisites

- Node.js 20+
- npm 10+
- MongoDB 7+ running locally, or a MongoDB Atlas connection string

## Environment configuration

Copy the examples and keep the real files uncommitted:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Backend defaults:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/food_delivery
JWT_SECRET=replace_with_secure_secret
CLIENT_URL=http://localhost:5173
```

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

Use a long, random `JWT_SECRET` outside development. Never commit a real Atlas URI or secret.

## Install, seed, and run

```powershell
npm run install:all
npm run seed
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). The API is at [http://localhost:5000/api](http://localhost:5000/api), with a health check at `/api/health`.

Separate commands are also available:

```powershell
npm run dev:backend
npm run dev:frontend
npm run build
```

Or run inside each package with `npm install` and `npm run dev`. The seed is repeatable and replaces Foodie collections with 8 restaurants, 32 menu items, 4 vouchers, and the two demo users.

## Demo credentials

- Customer: `demo@foodie.test` / `Foodie@123`
- Administrator: `admin@foodie.test` / `Foodie@123`

These credentials are intentionally fake and development-only.

## REST API

| Area        | Endpoints                                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Auth        | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`                                                                   |
| Restaurants | `GET /restaurants`, `GET /restaurants/:id`, `POST`, `PUT`, `DELETE`                                                         |
| Foods       | `GET /foods`, `GET /foods/:id`, `GET /restaurants/:id/foods`, `POST`, `PUT`, `DELETE`                                       |
| Cart        | `GET /cart`, `POST /cart/items`, `PUT /cart/items/:itemId`, `DELETE /cart/items/:itemId`, `DELETE /cart`                    |
| Vouchers    | `GET /vouchers`, `POST /vouchers/validate`, `POST`, `PUT`, `DELETE`                                                         |
| Orders      | `POST /orders`, `GET /orders`, `GET /orders/:id`, `PUT /orders/:id/items`, `PATCH /orders/:id/status`, `DELETE /orders/:id` |

Search examples: `/restaurants?search=pizza&rating=4`, `/foods?isVeg=true`, `/foods?category=Biryani&maxPrice=300`.

Every mutation returns a consistent `{ success, message, data }` shape. See [backend/requests.http](backend/requests.http) for runnable CRUD demonstrations covering registration, login, catalogue management, cart, vouchers, checkout, order editing, and status updates.

## Authentication and admin access

Passwords are hashed with bcrypt and never returned. Login issues a seven-day JWT. The Axios client adds it as a bearer token. Checkout, cart, orders, profile, and admin operations are protected. Restaurant, food, and voucher mutations plus order status updates require the seeded `ADMIN` role.

## Voucher and order calculations

- `WELCOME50`: 50% off, maximum ₹150, minimum ₹299
- `FOODIE100`: flat ₹100 off, minimum ₹499
- `SAVE20`: 20% off, maximum ₹200, minimum ₹599
- `FREEDEL`: free delivery, minimum ₹399

The API fetches current food records, rejects unavailable food or mixed restaurants, validates the voucher, and calculates subtotal, discount, 5% tax, delivery, and grand total. It never accepts a browser-calculated final price.

## Two-minute update logic

At creation, the server stores `placedAt` and `editableUntil = placedAt + 2 minutes`. `PUT /api/orders/:id/items` checks the server clock before any update. Valid edits may add/remove items or change quantities only within the same restaurant. Pricing and voucher eligibility are then recalculated. Expired requests return HTTP 403 with: `The 2-minute order modification window has expired.` The visible countdown is UX only.

## Demo payment flow

The card form is explicitly marked TEST MODE. It performs browser formatting/validation, then sends only `paymentMethod: "CARD"` and `paymentToken: "demo-payment-token"`. Card number and CVV are never logged, persisted, or sent to MongoDB. The backend stores only method, status, and a fake `TXN-FD-...` transaction ID. Cash on delivery remains `PENDING` until fulfilment.

## Screenshots

Add final demonstration screenshots here after running the seeded application locally.

## Troubleshooting

- `Database connection failed`: start MongoDB, or put a valid Atlas URI in `backend/.env`.
- Empty restaurant list: run `npm run seed` and confirm the API health endpoint responds.
- 401 responses: sign in again and ensure the browser has `foodie_token` in local storage.
- CORS errors: make `CLIENT_URL` match the exact Vite origin.
- Port conflict: change `PORT` or Vite's port and update `VITE_API_URL` / `CLIENT_URL` together.
- Build verification: run `npm run build`; both TypeScript packages must compile before presenting.

## Security notes

Helmet headers, explicit CORS, body-size limits, validation, ObjectId checks, password hashing, role checks, centralized errors, and environment variables are included. This is a teaching application: replace the demo token flow with a PCI-compliant payment provider before any real-world use.
