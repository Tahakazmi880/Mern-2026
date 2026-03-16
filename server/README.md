# 🚀 VIP MERN Authentication Server 2026

A professional-grade, "VIP Level" MERN stack backend optimized for seamless React integration. This server features advanced authentication, role-based access control, dynamic service management, and production-ready security.

## 🌟 VIP Features

- 🛡️ **Advanced Authentication** - JWT-based auth with secure password hashing via `bcryptjs`.
- 👑 **Admin Dashboard Logic** - Dedicated `adminMiddleware` to protect sensitive data and actions.
- 📊 **Dashboard Stats** - Instant analytics for users, contacts, and services.
- ✅ **Zod Validation** - Strict schema validation for all incoming data (Auth & Contact).
- 📦 **Dynamic Services API** - Ready-to-use endpoint for populating your React frontend.
- 🖼️ **Image Management** - Secure profile image uploads with automatic filesystem cleanup.
- 📋 **Professional Logging** - High-resolution request tracking with status codes and response times.
- 🧪 **Developer Ready** - Includes a complete [Frontend Integration Guide](./FRONTEND_INTEGRATION.md).

---

## 🛠️ Tech Stack & Security

- **Core**: Node.js, Express.js (v5+)
- **Database**: MongoDB & Mongoose
- **Validation**: Zod
- **File Handling**: Multer
- **Security**: CORS, JSON Web Tokens (JWT), Path Sanitization, Environment Validation

---

## 📁 Project Structure

```
server/
├── controller/
│   ├── auth-controller.js      # Auth & Admin Logic
│   ├── contact-controller.js   # Contact Management
│   └── service-controller.js   # Services Data API
├── middlewares/
│   ├── auth-middleware.js      # JWT Verification
│   ├── admin-middleware.js     # Role-based Access Control
│   ├── error-middleware.js     # Centralized Error Handler
│   ├── upload-middleware.js    # Multer Configuration
│   └── validate-middleware.js  # Zod Logic
├── models/
│   ├── user-model.js           # User Schema
│   ├── contact-model.js        # Contact Schema
│   └── service-model.js        # Service Schema
├── router/
│   ├── auth-router.js          # Main Auth & Admin Routes
│   ├── contact-router.js       # Contact Form Routes
│   └── service-router.js       # Data Services Routes
├── uploads/                    # Secure Image Storage
├── validators/                 # Zod Schemas
└── FRONTEND_INTEGRATION.md     # 🚀 React Connection Guide
```

---

## ⚡ Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment**
   Create a `.env` file based on [.env.example](./.env.example):
   ```env
   mongodb_uri=your_uri
   PORT=5000
   JWT_SECRET_KEY=your_secret
   ```

3. **Seed Database (Optional)**
   Populate your database with professional service data:
   ```bash
   npm run seed
   ```

4. **Run Server**
   ```bash
   npm run dev  # Development (Nodemon)
   npm start    # Production
   ```


---

## 🔌 Core API Endpoints

### 👤 User API
| Method | Endpoint | Access | Usage |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Public | Signup with image |
| POST | `/api/auth/login` | Public | Secure Login |
| GET | `/api/auth/me` | User | Get profile data |

### 👑 Admin API
| Method | Endpoint | Access | Usage |
| :--- | :--- | :--- | :--- |
| GET | `/api/auth/admin/stats` | Admin | Dashboard analytics |
| GET | `/api/auth/users` | Admin | Manage all users |
| GET | `/api/form/contact/admin` | Admin | View messages |

### 📦 Application Data
| Method | Endpoint | Access | Usage |
| :--- | :--- | :--- | :--- |
| GET | `/api/data/service` | Public | Fetch services for React |
| POST | `/api/form/contact` | Public | Contact form submission |

---

## 👨‍💻 Front-End Connection
For details on how to connect your React application, please refer to the **[Frontend Integration Guide](./FRONTEND_INTEGRATION.md)**.

## 📄 License
ISC

---
**Build with ❤️ for MERN Stack 2026**

