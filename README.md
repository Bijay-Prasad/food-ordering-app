# 🍽️ FoodHub – Full Stack Food Ordering Platform

A production-ready **Food Ordering Web Application** built with modern technologies, featuring restaurant management, cart functionality, order tracking, and a comprehensive admin dashboard.

---

## ✨ Features

- 🍕 **Restaurant Listing** – Browse available restaurants and menus
- 🛒 **Cart Management** – Add, update, and remove items seamlessly
- 📦 **Order Placement & Tracking** – Place orders and track their status in real-time
- 👤 **Authentication** – Secure user registration and login with JWT
- 🔐 **Role-Based Access Control** – Separate customer and admin interfaces
- 🛠️ **Admin Panel** – Manage restaurants, orders, and view analytics
- 🎨 **Modern UI** – Beautiful, responsive design with Tailwind CSS
- 📱 **Mobile Responsive** – Optimized for all device sizes

---

## 🚀 Tech Stack

### **Frontend**
- **Next.js** (App Router) – React framework for production
- **Tailwind CSS** – Utility-first CSS framework
- **React Axios** – Data fetching and state management
- **React-Toastify** – Toast notifications
- **Lucide Icons** – Modern icon library

### **Backend**
- **Node.js + Express** – Backend framework
- **MongoDB + Mongoose** – NoSQL database and ODM
- **JWT Authentication** – Secure token-based auth
- **Cloudinary** – Image upload and management

---

## 📦 Installation & Setup Guide

Follow these steps to run the application on your local machine.

### **Prerequisites**
- Node.js (v16 or higher)
- MongoDB (local or Atlas connection)
- Git

---

### 1️⃣ **Clone the Repository**
```bash
git clone https://github.com/Bijay-Prasad/food-ordering-app.git
cd food-ordering-app
```

---

### 2️⃣ **Install Dependencies**

#### Install backend dependencies:
```bash
cd server
npm install
```

#### Install frontend dependencies:
```bash
cd client
npm install
```

---

### 3️⃣ **Environment Variables Setup**

Create `.env` files in both `backend` and `frontend` folders.

#### **Backend `.env`** (inside `/backend`):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

**Note:** Replace placeholder values with your actual credentials:
- Get MongoDB URI from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) or use local MongoDB
- Generate a strong JWT secret (e.g., random string)

#### **Frontend `.env.local`** (inside `/frontend`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

### 4️⃣ **Start the Backend Server**
```bash
cd backend
npm run dev
```

✅ **Backend server running at:** `http://localhost:5000`

---

### 5️⃣ **Start the Frontend Application**
```bash
cd frontend
npm run dev
```

✅ **Frontend application running at:** `http://localhost:3000`

---

## 🧪 Testing User Roles

### **Customer Account**
1. Navigate to `http://localhost:3000`
2. Click on **Sign In** and create a new account
3. Browse restaurants, add items to cart, and place orders

### **Admin Account**
Use the pre-seeded admin credentials:
```
Email: nick@foodhub.com
Password: admin123
```

**Admin Panel URL:** `http://localhost:3000/admin`

**Admin Capabilities:**
- Manage restaurants (add, edit, delete)
- View and manage all orders
- Access analytics dashboard
- Manage menu items

---

## 📁 Project Structure
```
foodhub/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & validation
│   └── server.js        # Entry point
│
├── frontend/
│   ├── app/             # Next.js app directory
│   ├── components/      # React components
│   ├── lib/             # Utilities & API calls
│   └── public/          # Static assets
│
└── README.md
```

---

## 🔧 Available Scripts

### **Backend**
```bash
npm run dev      # Start development server
npm start        # Start production server
```

### **Frontend**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
```

---

## 🐛 Troubleshooting

### **MongoDB Connection Issues**
- Verify your `MONGO_URI` is correct
- Check if MongoDB is running (for local installations)
- Ensure IP whitelist is configured (for Atlas)

### **Port Already in Use**
- Change the `PORT` in backend `.env` file
- Update `NEXT_PUBLIC_API_URL` in frontend `.env.local` accordingly

### **Authentication Errors**
- Clear browser cookies and local storage
- Verify `JWT_SECRET` is set in backend `.env`

---

## 📝 API Documentation

Base URL: `http://localhost:5000`

### **Authentication Endpoints**
- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – User login
- `GET /api/auth/profile` – Get user profile

### **Restaurant Endpoints**
- `GET /api/restaurants` – Get all restaurants
- `GET /api/restaurants/:id` – Get restaurant details
- `POST /api/restaurants` – Create restaurant (Admin)

### **Order Endpoints**
- `POST /api/orders` – Place new order
- `GET /api/orders/user` – Get user orders
- `GET /api/orders` – Get all orders (Admin)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@Bijay-Prasad](https://github.com/Bijay-Prasad)
- Email: bijaylife2001@gmail.com

---

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- MongoDB for the database solution
- Tailwind CSS for the styling system
- All open-source contributors

---

**⭐ If you found this project helpful, please give it a star!**