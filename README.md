# 🎬 Movie App

A movie management dashboard built with React 19 and Material UI. Manage movie lists, view statistics, and sort items with drag-and-drop.

## ✨ Features

- 🔐 **Login**: Any valid email + 6 character password
- 📊 **Dashboard & Analytics**: Visualized movie data with ApexCharts
- 📋 **Movie Management**: CRUD operations, Table/Card views, Drag & Drop sorting
- 📱 **Responsive Design**: Works on mobile and desktop
- 🎨 **Modern UI**: Material UI v7 components

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Material UI
- **Routing**: React Router Dom v7
- **State**: React Context API
- **Forms**: Formik, Yup
- **Charts**: ApexCharts
- **Drag & Drop**: @dnd-kit

## 🚀 Getting Started

### Installation

```bash
git clone https://github.com/username/movieApp.git
cd movieApp
npm install
npm run dev
```

App runs at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/     # UI components (analytics, common, movies)
├── context/        # State management (MovieContext)
├── pages/          # HomePage, LoginPage
├── utils/          # Helpers and mock data
└── App.jsx         # Routes and theme
```

## 📜 Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
