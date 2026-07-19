# 🏥 Patient Information Management System

<p align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)
![Axios](https://img.shields.io/badge/Axios-HTTP-purple)
![Bootstrap Icons](https://img.shields.io/badge/Bootstrap-Icons-7952B3?logo=bootstrap)
![License](https://img.shields.io/badge/License-MIT-yellow)

</p>

A full-stack **Patient Information Management System** built using **React, Node.js, Express.js, and PostgreSQL**.

The application allows users to efficiently manage patient records through complete CRUD operations with client-side validation, search functionality, pagination, responsive UI, and a modern hospital-themed interface.

---

# 📑 Table of Contents

- Features
- Tech Stack
- Project Architecture
- Screenshots
- Installation
- API Endpoints
- Folder Structure
- Learning Outcomes
- Future Enhancements
- Author

---

# ✨ Features

✅ Add New Patient

✅ Update Existing Patient

✅ Delete Patient

✅ View All Patients

✅ Search by Patient ID

✅ Pagination

✅ Responsive UI

✅ Form Validation

✅ Reset Form

✅ Delete Confirmation Dialog

✅ Bootstrap Icons

✅ Hospital-Themed Dashboard

✅ PostgreSQL Database Integration

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Axios
- Bootstrap Icons
- CSS3

## Backend

- Node.js
- Express.js

## Database

- PostgreSQL

---

# 🏗 Project Architecture

```
React Frontend
       │
       │ Axios
       ▼
Express REST API
       │
       ▼
PostgreSQL Database
```

---

# 📷 Screenshots

## Dashboard

```
screenshots/dashboard.png
```

## Add Patient

```
screenshots/add-patient.png
```

## Edit Patient

```
screenshots/edit-patient.png
```

## Search and Pagination

```
screenshots/search-pagination.png
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/patient-information-management-system.git
```

---

## Backend Setup

```bash
cd backend
```

Install packages

```bash
npm install
```

Create a `.env` file

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=patient_management_db
DB_PASSWORD=your_password
DB_PORT=5432
PORT=3000
```

Start backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run frontend

```bash
npm run dev
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/patients | Get all patients |
| GET | /api/patients/:id | Get patient by ID |
| POST | /api/patients | Create patient |
| PUT | /api/patients/:id | Update patient |
| DELETE | /api/patients/:id | Delete patient |

---

# 📁 Folder Structure

```
Patient-Information-Management-System
│
├── backend
│   ├── config
│   │     db.js
│   │
│   ├── controllers
│   │     patientController.js
│   │
│   ├── routes
│   │     patientRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │     App.jsx
│   │     App.css
│   │     main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots
│
└── README.md
```

---

# 📚 Learning Outcomes

During this project I learned:

- React Components
- React Hooks
- State Management
- CRUD Operations
- REST APIs
- Axios
- Express.js
- PostgreSQL
- SQL Queries
- Form Validation
- Pagination
- Search Functionality
- Responsive UI Design
- MVC Architecture
- Git & GitHub

---

# 🔮 Future Enhancements

- Authentication (JWT)
- Role-Based Access Control
- Dashboard Analytics
- Export to Excel/PDF
- Advanced Search Filters
- Sorting
- Dark Mode
- Email Notifications

---

# 👨‍💻 Author

**Gowtham Saminathan**

GitHub:
https://github.com/samigo01

LinkedIn:
https://www.linkedin.com/in/gowthamsaminathan991/


---


# 📜 License

This project is developed for learning purposes and portfolio demonstration.

---


⭐ If you found this project helpful, consider giving it a star!
