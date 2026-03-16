# 📟 Frontend Integration Guide (React)

This guide provides everything you need to connect your React frontend to this professional-grade MERN backend.

## 📍 API Configuration
**Base URL**: `http://localhost:5000/api`

---

## 🔑 Authentication Flow

### 📝 Registration
- **Endpoint**: `POST /auth/register`
- **Content-Type**: `multipart/form-data`
- **Fields**: `username`, `email`, `phone`, `password`, `profileImage` (File)
- **Cookie**: Automatically sets an HTTP-only `token` cookie.

### 🔓 Login
- **Endpoint**: `POST /auth/login`
- **Content-Type**: `application/json`
- **Response**: Returns a `token` and sets an HTTP-only `token` cookie.
- **Client Side**: You don't need to manually store the token for cross-origin requests if you use `credentials: 'include'`.

### 🚪 Logout
- **Endpoint**: `POST /auth/logout`
- **Action**: Clears the HTTP-only `token` cookie.

### 👤 Current User (Protected)
- **Endpoint**: `GET /auth/me`
- **Auth**: Supports both `Authorization: Bearer <token>` header AND the automatic `token` cookie.

> [!IMPORTANT]
> **React Config**: To use Cookie-based authentication across origins, you **MUST** set `withCredentials: true` in your Axios config or `credentials: 'include'` in your `fetch()` calls.



---

## 🛠️ Data Fetching

### 📦 Services (Public)
- **Endpoint**: `GET /data/service`
- **Example**: Use this to populate your "Services" page.

### 📧 Contact Form
- **Endpoint**: `POST /form/contact`
- **Body**: `{ "username": "...", "email": "...", "message": "..." }`
- **Note**: This has Zod validation. It will return errors if fields are missing or too short.

---

## 🛡️ Admin Dashboard Endpoints
*Requires `isAdmin: true` and a valid token.*

- **Stats**: `GET /auth/admin/stats` (Returns counts of users, contacts, and services)
- **All Users**: `GET /auth/users`
- **All Contacts**: `GET /form/contact/admin`
- **Delete Contact**: `DELETE /form/contact/admin/delete/:id`

---

## 🖼️ Image Handling
When displaying user profile images in React:
```jsx
<img src={`http://localhost:5000${user.profileImage}`} alt="Profile" />
```

## ⚠️ Error Handling
The backend returns error messages in this format:
```json
{
  "message": "Error description",
  "extraDetails": "More specific details"
}
```
For validation errors (400), check the `errors` array for specific field issues.
