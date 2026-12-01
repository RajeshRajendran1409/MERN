# Student Portal — Fullstack CRUD Application

An end-to-end fullstack Student Management System built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express 5 + MongoDB + Cloudinary** on the backend.

## Project Structure

```text
student-api-project/
├── backend/                  # Express REST API + Mongoose + Multer + Cloudinary
│   ├── src/
│   │   ├── config/           # MongoDB & Cloudinary configuration
│   │   ├── controllers/      # Student CRUD + image lifecycle handlers
│   │   ├── middlewares/      # Validation, Multer upload, logging, error handler
│   │   ├── models/           # Mongoose Student schema
│   │   ├── routes/           # /api/students routes
│   │   └── server.js         # Express entry point
│   ├── .env                  # Local environment configuration
│   └── package.json
└── frontend/                 # React 19 + Vite + Tailwind CSS + React Router
    ├── src/
    │   ├── Components/       # Navbar, StudentForm, ConfirmModal
    │   ├── Pages/            # Home, AddEditStudent, StudentDetail, About
    │   ├── services/         # Axios API client (student_api.js)
    │   └── utils/            # Formatting helpers
    └── package.json
```

## Prerequisites

- **Node.js** (v18+ recommended)
- **MongoDB** running locally on `127.0.0.1:27017` (or update `MONGO_URI` in `backend/.env`)

## How to Run

### 1. Start the Backend Server

```bash
cd backend
npm install
npm run dev
```

The API server runs at `http://localhost:3000`.

### 2. Start the Frontend Dev Server

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The React app runs at `http://localhost:5173`.
