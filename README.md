# 🎬 Movie App v2 (Fullstack)

A professional movie management dashboard upgraded to a **Fullstack Application**. Built with React 19, Material UI, Node.js, and PostgreSQL.

## ✨ Features

- 🔐 **Secure Authentication**: JWT-based login and registration with Bcrypt password hashing.
- 🎬 **Movie CRUD**: Full movie management with user ownership protection (IDOR protected).
- 📊 **Dashboard & Analytics**: Visualized movie data with ApexCharts.
- 📋 **Management**: Table/Card views, Drag & Drop sorting (tracked by `sort_order` in DB).
- �️ **Soft Delete**: Professional data management using `deleted_at` timestamps.
- 📖 **API Documentation**: Live interactive documentation via **Swagger (OpenAPI)**.
- 📱 **Responsive Design**: Modern UI optimized for all devices.

## 🛠️ Tech Stack

### Frontend

- **Framework**: React 19, Vite
- **UI/Components**: Material UI v7, @dnd-kit
- **Charts**: ApexCharts
- **State/Forms**: React Context API, Formik, Yup

### Backend

- **Environment**: Node.js, TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL (via Docker)
- **Security**: JWT, Bcrypt, Middleware (Auth Guard)
- **Documentation**: Swagger UI

## 🚀 Fullstack Setup

### 1. Database (Docker)

Ensure Docker is installed and run:

```bash
docker-compose up -d
```

### 2. Backend Installation

```bash
cd backend
npm install
# Create .env file based on .env.example
npm run db:init   # Initialize database tables
npm run dev       # Start backend at http://localhost:5001
```

_Live API Docs: http://localhost:5001/api-docs_

### 3. Frontend Installation (Root)

```bash
# In the root directory
npm install
npm run dev       # Start frontend at http://localhost:5173
```

## 📁 Project Structure

```
.
├── backend/            # Node.js TypeScript API
│   ├── src/
│   │   ├── config/     # DB connection
│   │   ├── controllers/# Request handling
│   │   ├── services/   # Business logic
│   │   ├── routes/     # API endpoints
│   │   └── dbs/        # SQL schemas & init scripts
├── src/                # React Frontend
│   ├── components/     # UI components
│   ├── context/        # State management
│   ├── pages/          # View components
│   └── App.jsx         # Main router
└── docker-compose.yml  # PostgreSQL setup
```
