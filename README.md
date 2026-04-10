# User Authentication System

A full-stack web application for **User Authentication & Session Management** built with **React** (frontend) and **Spring Boot** (backend).

## 📁 Project Structure

```
user-authentication-system/
├── backend/     ← Spring Boot REST API
└── frontend/    ← React + Vite application
```

## 🚀 Features

- **Register** — Create a new account (stored in H2 in-memory database)
- **Login** — Authenticate with username & password; `userId` stored in `localStorage`
- **Protected Routes** — Home and Profile pages redirect to Login if not authenticated
- **Profile** — Fetches full user details from the backend
- **Logout** — Clears localStorage and redirects to Login
- **Navigation** — Responsive navbar with dynamic links

## 🛠️ Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Frontend  | React 18, Vite, React Router DOM, Axios |
| Backend   | Spring Boot 3, Spring Data JPA |
| Database  | H2 (In-Memory)           |
| Styling   | Vanilla CSS (Dark Mode)  |

## ⚙️ Setup & Run

### Backend

```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

## 📡 API Endpoints

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| POST   | `/api/auth/register`  | Register a new user   |
| POST   | `/api/auth/login`     | Login and get userId  |
| GET    | `/api/users/{id}`     | Get full user profile |
