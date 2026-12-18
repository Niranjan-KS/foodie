# 🍔 Foodie — Full-Stack Food Delivery Platform

### Discover. Order. Track. Enjoy.

**Foodie** is a full-stack food delivery web application built with React, TypeScript, Node.js, Express, and MongoDB. It provides an end-to-end food ordering experience, from browsing restaurants and managing a shopping cart to voucher application, checkout, simulated payments, and order tracking.

The platform also includes an administrative interface for managing restaurants, food items, vouchers, and customer orders.

> Built to demonstrate full-stack development, REST API design, authentication, database management, and real-world business logic.

---

## 📸 Application Screenshots

Explore the Foodie application through its interface and key workflows.

### 01. Customer Homepage

![Foodie Homepage](screenshots/homepage.png)

### 02. Restaurant Listing & Food Discovery

![Restaurant Listing](screenshots/restaurant-listing.png)

### 03. Restaurant Menu & Food Details

![Restaurant Menu](screenshots/restaurant-menu.png)

### 04. Shopping Cart & Checkout

![Shopping Cart](screenshots/cart-checkout.png)

### 05. Order Tracking

![Order Tracking](screenshots/order-tracking.png)

### 06. Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

> Screenshots will be added as the application interface is documented.

---

## ✨ Key Features

### 🛒 Customer Experience

- **User Authentication:** Customer registration, login, and JWT-based authentication.
- **Restaurant Discovery:** Browse restaurants and explore available food items.
- **Food Catalogue:** View food details, categories, availability, and pricing.
- **Shopping Cart:** Server-backed cart with quantity management.
- **Voucher System:** Apply discount vouchers with eligibility and minimum-order validation.
- **Checkout:** Automated calculation of subtotal, discounts, taxes, and delivery charges.
- **Payment Simulation:** Demonstration payment flow supporting card test mode and Cash on Delivery.
- **Order Management:** View order history and individual order details.
- **Order Tracking:** Follow order status through different fulfilment stages.
- **Order Modification:** Modify order items within a server-enforced two-minute window.
- **Profile Management:** Protected customer account functionality.

### ⚙️ Administrative Features

- Restaurant creation, updating, and deletion.
- Food item and menu management.
- Voucher creation and management.
- Order status management.
- Administrative access through role-based authorization.

---

## 🚀 Technical Highlights

### 1. Server-Side Business Logic

Important business calculations are performed on the backend rather than trusting values sent by the frontend.

The backend independently validates:

- Food availability and unit prices.
- Restaurant consistency within an order.
- Voucher eligibility.
- Discounts and delivery charges.
- Tax calculations and final order totals.

This helps prevent clients from manipulating checkout calculations.

### 2. Two-Minute Order Modification Window

One of the key business rules implemented in Foodie is the ability to modify an order within two minutes of placing it.

**How it works:**

1. When an order is created, the backend records its placement timestamp.
2. An editable deadline is calculated using the server clock.
3. Customers can add, remove, or update item quantities before the deadline.
4. The backend checks the deadline before accepting modifications.
5. Once the time expires, further modifications are rejected.

The countdown displayed in the frontend is only a user-interface indicator; the backend remains authoritative.

### 3. Secure Authentication & Authorization

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Role-based access control.
- Input validation and centralized error handling.

### 4. Reliable Order & Payment Handling

- Order items retain snapshots of their names and prices.
- Server-side checkout calculations.
- Simulated card payment flow.
- Payment details are not stored in MongoDB.
- Cash on Delivery support.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Routing | React Router |
| API Communication | Axios |
| State Management | Context API |
| UI Notifications | Sonner |
| Icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| Security | Helmet, CORS |
| Logging | Morgan |
| Development Tools | npm, Prettier, Concurrently |

---

## 🏗️ Application Architecture

Foodie follows a modular client-server architecture.

### High-Level Architecture

```text
                CUSTOMER / ADMIN
                       |
                       v
              REACT + TYPESCRIPT
                       |
                       v
                AXIOS SERVICES
                       |
                       v
                 REST API
                       |
                       v
              EXPRESS ROUTES
                       |
                       v
            VALIDATION / AUTH
                  MIDDLEWARE
                       |
                       v
                 CONTROLLERS
                       |
                       v
                  SERVICES
                       |
                       v
                  MONGOOSE
                       |
                       v
                   MONGODB
```

The backend is responsible for business rules, authorization, validation, and persistent data operations.

---

## 📂 Project Structure

```text
foodie/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── validators/
│   │
│   ├── requests.http
│   ├── .env.example
│   └── package.json
│
├── package.json
├── package-lock.json
├── .gitignore
├── .prettierignore
├── .prettierrc.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run Foodie locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm 10 or later
- MongoDB 7 or later, or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Niranjan-KS/foodie.git

cd foodie
```

### 2. Install Dependencies

Install the dependencies for both frontend and backend:

```bash
npm run install:all
```

### 3. Configure Environment Variables

Create environment files from the provided examples.

**Windows PowerShell:**

```powershell
Copy-Item backend/.env.example backend/.env

Copy-Item frontend/.env.example frontend/.env
```

**Backend configuration — `backend/.env`**

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/food_delivery
JWT_SECRET=replace_with_secure_secret
CLIENT_URL=http://localhost:5173
```

**Frontend configuration — `frontend/.env`**

```env
VITE_API_URL=http://localhost:5000/api
```

Replace the development values with appropriate local configuration. Never commit real credentials or secrets.

### 4. Start MongoDB

Ensure MongoDB is running locally or configure your MongoDB Atlas connection string.

### 5. Seed the Database

Populate the database with sample restaurants, food items, vouchers, and demo accounts:

```bash
npm run seed
```

The seed script creates:

- 8 restaurants
- 32 food items
- 4 discount vouchers
- 2 development demo accounts

### 6. Start the Application

Run both frontend and backend development servers:

```bash
npm run dev
```

The application will be available at:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| API Health Check | http://localhost:5000/api/health |

---

## 🔐 Demo Credentials

Use the following development accounts to explore the application.

| Role | Email | Password |
|---|---|---|
| Customer | demo@foodie.test | Foodie@123 |
| Administrator | admin@foodie.test | Foodie@123 |

**Note:** These are development-only demo credentials, not production accounts.

---

## 🎟️ Voucher System

Foodie includes a voucher validation system with different discount mechanisms.

| Voucher | Discount | Minimum Order |
|---|---|---|
| WELCOME50 | 50% off (max ₹150) | ₹299 |
| FOODIE100 | Flat ₹100 off | ₹499 |
| SAVE20 | 20% off (max ₹200) | ₹599 |
| FREEDEL | Free delivery | ₹399 |

All voucher eligibility and discount calculations are validated by the backend.

---

## 🔌 REST API Overview

The backend exposes RESTful endpoints for the main application modules.

| Module | Supported Operations |
|---|---|
| Authentication | Register, Login, Get Current User |
| Restaurants | List, Get Details, Create, Update, Delete |
| Food Items | List, Get Details, Create, Update, Delete |
| Cart | View, Add, Update, Remove, Clear |
| Vouchers | List, Validate, Create, Update, Delete |
| Orders | Create, List, Get Details, Modify Items, Update Status, Delete |

### Example API Endpoints

```http
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/restaurants
GET    /api/restaurants/:id

GET    /api/foods
GET    /api/foods/:id

GET    /api/cart
POST   /api/cart/items
PUT    /api/cart/items/:itemId
DELETE /api/cart/items/:itemId

GET    /api/vouchers
POST   /api/vouchers/validate

POST   /api/orders
GET    /api/orders
GET    /api/orders/:id
PUT    /api/orders/:id/items
PATCH  /api/orders/:id/status
```

For complete API demonstrations and request examples, refer to:

`backend/requests.http`

---

## 🧪 Available Development Commands

Run these commands from the project root.

| Command | Description |
|---|---|
| `npm run install:all` | Install frontend and backend dependencies |
| `npm run dev` | Start frontend and backend together |
| `npm run dev:frontend` | Start frontend only |
| `npm run dev:backend` | Start backend only |
| `npm run seed` | Populate the database with demo data |
| `npm run build` | Build frontend and backend |
| `npm run format` | Format project files |
| `npm run format:check` | Check code formatting |

---

## 🔒 Security & Validation

The application incorporates several backend security and validation practices:

- Password hashing with bcryptjs.
- JWT authentication and protected endpoints.
- Role-based authorization for administrative operations.
- Request validation using express-validator.
- Security headers using Helmet.
- Configured CORS policies.
- ObjectId validation.
- Centralized error handling.
- Environment-based configuration.

**Payment Disclaimer:** Foodie uses a simulated payment flow for demonstration purposes. It is not connected to a real payment gateway and should not be used to process actual payments.

---

## 🔮 Future Enhancements

Potential areas for further development include:

- Integration with a real payment gateway.
- Live delivery location tracking.
- Enhanced restaurant discovery and filtering.
- Real-time notifications.
- Improved analytics and reporting.
- Automated testing and deployment pipelines.

---

## 👨‍💻 Developer

**Niranjan K S**

Software Engineer | Backend Development | Full-Stack Engineering

- 🌐 Portfolio: https://d19e0ufjru491f.cloudfront.net/
- 💻 GitHub: https://github.com/Niranjan-KS
- 📂 Project Repository: https://github.com/Niranjan-KS/foodie

---

### 🍔 Foodie — From discovering your favourite food to tracking your order, all in one place.

*Designed and developed to explore real-world full-stack engineering concepts.*
