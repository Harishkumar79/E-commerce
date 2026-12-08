# E-Commerce Full-Stack Application

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce web application featuring a customer storefront, product filtering and search, shopping cart, PayPal sandbox checkout, product reviews, and a role-based admin panel for managing products, orders, and homepage banners. Built with a responsive layout across desktop, tablet, and mobile viewports.

---

## Features

### Authentication & Role-Based Access
- User registration and login with password hashing (`bcryptjs`) and JWT authentication (`jsonwebtoken`).
- Protected route guards (`CheckAuth`) that automatically redirect users based on authentication state and role (`user` vs `admin`).
- Unauthorized (`/unauth-page`) and 404 Not Found fallback pages.

### Customer Storefront (`/shop/*`)
- **Home Page (`/shop/home`):** Auto-playing featured banner slider, quick category navigation (`Men`, `Women`, `Kids`, `Accessories`, `Footwear`), brand browsing (`Nike`, `Adidas`, `Puma`, `Levi's`, `Zara`, `H&M`), and featured products grid.
- **Product Listing (`/shop/listing`):** Multi-select filtering by category and brand (sticky sidebar on desktop, slide-out drawer on mobile/tablet) and sorting (`Price: Low to High`, `Price: High to Low`, `Title: A to Z`, `Title: Z to A`).
- **Product Details & Reviews:** Product detail modal showing pricing, sale price, stock status badges (`Sale`, `Only X left`, `Out Of Stock`), average star rating, customer reviews, and a review submission form.
- **Real-Time Product Search (`/shop/search`):** Debounced keyword search across products with quick add-to-cart and product detail preview.
- **Shopping Cart Drawer:** Slide-over cart with item quantity increment/decrement, stock limit validation, item removal, and live subtotal calculation.
- **Checkout & PayPal Payments (`/shop/checkout`):** Address selection/management integrated with PayPal REST SDK sandbox payment initiation, return capture (`/shop/paypal-return`), and payment confirmation (`/shop/payment-success`).
- **User Account (`/shop/account`):**
  - **Orders Tab:** Order history (responsive cards on mobile, table on desktop) with a detailed order modal showing items, totals, payment status, and shipping details.
  - **Address Tab:** Add, edit, and delete up to 3 saved shipping addresses.

### Admin Panel (`/admin/*`)
- **Dashboard (`/admin/dashboard`):** Upload and manage storefront homepage featured banner images via Cloudinary.
- **Product Management (`/admin/products`):** Create, edit, and delete catalog products with image upload, pricing, sale pricing, category, brand, and inventory stock tracking.
- **Order Management (`/admin/orders`):** View all customer orders across the platform, inspect full order and shipping details, and update order statuses (`Pending`, `In Process`, `In Shipping`, `Delivered`, `Rejected`).

### Responsive UI & UX
- Mobile-first, responsive design powered by Tailwind CSS and Radix UI (shadcn/ui) primitives.
- Adaptive navigation (mobile slide-out drawers + sticky desktop headers/sidebars), scrollable modals/sheets, and mobile card views for order tables to prevent horizontal overflow from small phones to large desktop screens.
- Toast notifications for cart updates, auth feedback, address changes, reviews, and admin actions.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Redux Toolkit, React Router v7, Tailwind CSS, Radix UI (shadcn/ui), Axios, Lucide Icons
- **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, Multer, CORS, Cookie Parser, `dotenv`
- **Database:** MongoDB (Local MongoDB or MongoDB Atlas)
- **Integrations:** Cloudinary (image hosting), PayPal REST SDK (sandbox payment checkout)

---

## Folder Structure

```text
E-commerce/
├── client/                                 # React + Vite frontend
│   ├── public/                             # Static public assets
│   ├── src/
│   │   ├── assets/                         # Local banners and static images
│   │   ├── components/
│   │   │   ├── admin-view/                 # Admin layout, header, sidebar, product tile, image upload, orders & details
│   │   │   ├── auth/                       # Auth split-screen layout
│   │   │   ├── common/                     # Route guard (check-auth), reusable form, star rating
│   │   │   ├── not-access/                 # Unauthorized (403) page
│   │   │   ├── not-found/                  # Page Not Found (404) page
│   │   │   ├── shopping-view/              # Storefront header, layout, filter, product tile/details, cart, address, orders
│   │   │   └── ui/                         # Reusable Radix UI / shadcn primitives (Button, Card, Dialog, Sheet, Table, Tabs, etc.)
│   │   ├── config/                         # Form schemas, navigation menus, filter/sort/category/brand options
│   │   ├── hooks/                          # Custom React hooks (use-toast)
│   │   ├── lib/                            # Utility helpers (Tailwind class merger)
│   │   ├── pages/
│   │   │   ├── admin-view/                 # Admin pages (dashboard, products, orders, features)
│   │   │   ├── auth/                       # Login and Register pages
│   │   │   └── shopping-view/              # Storefront pages (home, listing, search, checkout, account, paypal-return, payment-success)
│   │   ├── store/                          # Redux Toolkit store & async slices
│   │   │   ├── admin/                      # Admin products & orders slices
│   │   │   ├── auth-slices/                # Authentication slice
│   │   │   ├── common-slice/               # Feature banner images slice
│   │   │   ├── shop/                       # Address, cart, order, product, review, search slices
│   │   │   └── store.js                    # Root Redux store configuration
│   │   ├── App.jsx                         # Main router and auth hydration
│   │   ├── index.css                       # Global styles & Tailwind theme tokens
│   │   └── main.jsx                        # Application entry point
│   ├── .env                                # Frontend environment variables (gitignored)
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                                 # Node.js + Express backend
│   ├── controllers/
│   │   ├── admin/                          # Admin product & order controllers
│   │   ├── auth/                           # Register, login, logout & JWT middleware
│   │   ├── common/                         # Featured banner image controller
│   │   └── shop/                           # Products, cart, address, order, search, review controllers
│   ├── helpers/
│   │   ├── cloudinary.js                   # Cloudinary & Multer memory storage setup
│   │   └── paypal.js                       # PayPal REST SDK sandbox setup
│   ├── models/                             # Mongoose schemas (User, Product, Cart, Address, Order, Review, Feature)
│   ├── routes/
│   │   ├── admin/                          # /api/admin/products & /api/admin/orders
│   │   ├── auth/                           # /api/auth
│   │   ├── common/                         # /api/common/feature
│   │   └── shop/                           # /api/shop/* (products, cart, address, order, search, review)
│   ├── .env                                # Backend environment variables (gitignored)
│   ├── package.json
│   └── server.js                           # Express app setup, CORS config, MongoDB connection & route mounting
│
└── README.md
```

---

## Prerequisites

Before running this project locally, make sure you have installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended) and `npm`
- [Git](https://git-scm.com/)
- [MongoDB](https://www.mongodb.com/) running locally on `127.0.0.1:27017` **or** a MongoDB Atlas connection string
- *(Optional for image uploads)* A [Cloudinary](https://cloudinary.com/) account
- *(Optional for checkout payments)* A [PayPal Developer](https://developer.paypal.com/) sandbox app

---

## Getting Started (Clone & Run Locally)

### 1. Clone the Repository

Open **Command Prompt (CMD)** or your terminal and run:

```cmd
git clone https://github.com/Harishkumar79/E-commerce.git
cd E-commerce
```

### 2. Configure Environment Variables

Create a `.env` file inside the `server` folder (`server\.env`):

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/ecommerce
CLIENT_BASE_URL=http://localhost:5173
CLIENT_BASE_URL_PRODUCTION=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

PAYPAL_CLIENT_ID=your_paypal_sandbox_client_id
PAYPAL_CLIENT_SECRET=your_paypal_sandbox_client_secret
```

> **Note:** `CLOUDINARY_*` and `PAYPAL_*` credentials are only required when uploading images or testing PayPal checkout. Core features (authentication, browsing, cart, addresses, and order views) work with MongoDB alone.

Create a `.env` file inside the `client` folder (`client\.env`):

```env
VITE_API_URL=http://localhost:5000
```

> **Connecting frontend to a live backend:** If you want to run only the local frontend against a deployed backend (e.g. Render), set `VITE_API_URL` to your deployed backend URL (without a trailing slash) and make sure `CLIENT_BASE_URL=http://localhost:5173` is configured in the deployed backend's environment variables so CORS allows local requests.

### 3. Install Dependencies

Install backend dependencies:

```cmd
cd server
npm install
```

Open a second CMD window (or navigate back to the project root) and install frontend dependencies:

```cmd
cd client
npm install
```

### 4. Run the Project Locally

You need **two terminals** running at the same time — one for the backend and one for the frontend.

**Terminal 1 — Start Backend Server (`http://localhost:5000`):**

```cmd
cd server
npm run dev
```

You should see:
```text
server is now running on port 5000
mongoDB connected
```

**Terminal 2 — Start Frontend Dev Server (`http://localhost:5173`):**

```cmd
cd client
npm run dev
```

Open your browser and visit **http://localhost:5173**.

---

## Available Scripts

### Backend (`server/`)
| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express API server with `nodemon` (auto-reloads on file changes) |
| `node server.js` | Starts the Express API server directly with Node.js |

### Frontend (`client/`)
| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on `http://localhost:5173` |
| `npm run build` | Builds the optimized production bundle into `client/dist` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the client codebase |

---

## Creating an Admin Account

New accounts registered via `/auth/register` are assigned `role: "user"` by default. To access the Admin Panel (`/admin/dashboard`, `/admin/products`, `/admin/orders`), register a user and update their document in the MongoDB `users` collection to set:

```json
{ "role": "admin" }
```

---

## API Endpoints Overview

| Module | Base Path | Endpoints |
| --- | --- | --- |
| **Auth** | `/api/auth` | `POST /register`, `POST /login`, `POST /logout`, `GET /check-auth` |
| **Admin Products** | `/api/admin/products` | `POST /upload-image`, `POST /add`, `PUT /edit/:id`, `DELETE /delete/:id`, `GET /get` |
| **Admin Orders** | `/api/admin/orders` | `GET /get`, `GET /details/:id`, `PUT /update/:id` |
| **Shop Products** | `/api/shop/products` | `GET /get`, `GET /get/:id` |
| **Cart** | `/api/shop/cart` | `POST /add`, `GET /get/:userId`, `PUT /update-cart`, `DELETE /delete/:userId/:productId` |
| **Address** | `/api/shop/address` | `POST /add`, `GET /get/:userId`, `PUT /update/:userId/:addressId`, `DELETE /delete/:userId/:addressId` |
| **Orders** | `/api/shop/order` | `POST /create`, `POST /capture`, `GET /list/:userId`, `GET /details/:id` |
| **Search** | `/api/shop/search` | `GET /:keyword` |
| **Reviews** | `/api/shop/review` | `POST /add`, `GET /:productId` |
| **Feature Banners** | `/api/common/feature` | `POST /add`, `GET /get` |
