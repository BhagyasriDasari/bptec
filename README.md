# Clothing E-Commerce (MERN Stack)

A fully functional e-commerce application built using the **MERN stack**  
(MongoDB, Express.js, React.js, Node.js).

This project includes:

- User authentication (JWT + HTTP-only cookies)
- Product browsing with search & filters
- Shopping cart (localStorage)
- Order placement
- Nodemailer integrated (email disabled for development)
- Clean folder structure (backend + frontend)

---

# 📁 Folder Structure

```
clothing-ecommerce/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── utils/
│   │   └── sendEmail.js
│   ├── seedProducts.js
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── package.json
│
└── README.md  ← (this file)
```

---

# 🛠 Backend Setup

### 1️⃣ Navigate to backend

```
cd backend
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Configure environment variables

Create `.env` inside `/backend`:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_url
JWT_SECRET=your_secret_key
EMAIL_USER=fake
EMAIL_PASS=fake
```

*(Email sending disabled during development.)*

### 4️⃣ Run backend

```
npm start
```

You should see:

```
Server running on port 5000
MongoDB connected
```

---

# 🎨 Frontend Setup

### 1️⃣ Navigate to frontend

```
cd frontend
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Start frontend

```
npm start
```

### App runs on:

- Frontend → **http://localhost:3000/**
- Backend → **http://localhost:5000/api/**

---

# 🚀 Features

### 🔐 Authentication
- Register
- Login
- JWT + HTTP-only cookie
- Protected routes

### 🛍 Products
- List all products
- Search
- Category filter
- Price filter
- Pagination

### 🛒 Shopping Cart
- Add to cart
- Update quantity
- Remove items
- Stored in localStorage

### 🧾 Orders
- Submit order
- Save order in MongoDB
- Email confirmation (disabled in development)

---

# 📦 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt
- Nodemailer (disabled dev mode)

### Frontend
- React.js
- React Router v6
- Axios
- Context API
- LocalStorage

---

# 🧪 Testing API with Postman

Login:

```
POST http://localhost:5000/api/auth/login
{
  "email": "test@example.com",
  "password": "123456"
}
```

Get Products:

```
GET http://localhost:5000/api/products
```

Place Order:

```
POST http://localhost:5000/api/orders
```

---

# 🎉 Final Notes

- Email is disabled for development, but can be enabled later.
- CORS is configured for React local development.
- Frontend and backend communicate via REST API.

---

### ✔ **Project ready to deploy** (Render, Vercel, Railway, etc.)

