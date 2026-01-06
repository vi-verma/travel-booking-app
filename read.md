📘 Travel Booking Management App

A full-stack Travel Booking Management application built with TypeScript end-to-end, featuring a Fastify backend, MongoDB database, and a React frontend with Material UI.

## ✨ Features

Backend

REST APIs for managing bookings

MongoDB persistence using Mongoose

Input validation using JSON Schema

HTTP Basic Authentication

CORS enabled for frontend integration

Swagger API documentation

Modular, scalable project structure

---

Frontend

React + TypeScript

Material UI (MUI) for UI components

Axios for API communication

Booking list (table view)

Create booking form

Update booking status

Snackbar-based error handling

---

🧱 Tech Stack
Backend

Node.js

Fastify

TypeScript

MongoDB + Mongoose

Swagger

Jest (API testing)

Frontend

React

TypeScript

Vite

Material UI (MUI)

Axios

🔐 Authentication

The backend uses HTTP Basic Authentication.

How it works

Every API request must include an Authorization header

Credentials are validated on the server before routing

Unauthorized requests return 401 Unauthorized

⚠️ Note:
Credentials are hardcoded on the frontend for demo purposes only.
Authentication is securely enforced on the backend.
===========================
Demo Credentials
Username: admin
Password: admin123
==========================

📂 Project Structure

backend/
├─ src/
│ ├─ app.ts
│ ├─ server.ts
│ ├─ modules/
│ │ └─ booking/
│ │ ├─ booking.controller.ts
│ │ ├─ booking.routes.ts
│ │ ├─ booking.model.ts
│ │ └─ booking.schema.ts
│ └─ plugins/
│ └─ swagger.ts
└─ tests/

frontend/
├─ src/
│ ├─ api/
│ ├─ components/
│ ├─ pages/
│ └─ App.tsx

---

PORT=4000
MONGO_URI=mongodb://localhost:27017/travel_booking
BASIC_AUTH_USER=admin
BASIC_AUTH_PASSWORD=admin123

---

▶️ Running the Application
1️⃣ Backend

cd backend
npm install
npm run dev
http://localhost:4000

Swagger Docs:
http://localhost:4000/docs

2️⃣ Frontend
cd frontend
npm install
npm run dev

http://localhost:5173

cd backend
npm test

🧠 Design Decisions

Basic Auth was chosen to match the assignment bonus requirement and keep the system simple.

Material UI was used for a clean, production-ready UI.

Manual Basic Auth was implemented after identifying lifecycle issues with plugin-based approaches, ensuring predictable and stable behavior.

Controllers remain lightweight, while routes define request contracts.

## Running with Docker (Recommended)

```bash
docker compose up --build
```
