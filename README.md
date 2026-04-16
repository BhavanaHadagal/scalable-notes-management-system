# Scalable Notes Management System with JWT Authentication & Role-Based Access

A full-stack assignment project built to demonstrate secure backend API development, authentication, role-based authorization, CRUD operations, frontend integration, and scalable project structure.

This project includes:
- A Node.js + Express.js backend
- A MongoDB database with Mongoose
- A React.js frontend
- JWT authentication
- Role-based access control for `user` and `admin`
- CRUD operations for a secondary entity: Notes

## Features

### Backend
- User registration API
- User login API
- Password hashing using bcryptjs
- JWT-based authentication
- Role-based authorization (`user` / `admin`)
- CRUD APIs for Notes
- Protected routes
- Input validation using express-validator
- Error handling middleware
- API versioning with `/api/v1`
- Modular and scalable backend folder structure

### Frontend
- User registration page
- User login page
- Protected dashboard
- Create note
- View notes
- Delete notes
- Success and error message handling
- Tailwind CSS polished UI

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- jsonwebtoken
- express-validator
- cors
- dotenv

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- Tailwind CSS

## Setup Instructions

### Backend Setup
```bash
cd backend
npm install
```

Create `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notesdb
JWT_SECRET=your_super_secret_key
```

Run backend:
```bash
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Base URL
`http://localhost:5000/api/v1`

## Security Practices
- Password hashing with bcryptjs
- JWT-protected routes
- Role-based authorization
- Input validation
- Ownership checks for note updates/deletes

## Scalability Note
- Modular folder structure for maintainability
- API versioning using `/api/v1`
- Easy to extend with new modules
- Ready for Docker/Redis/Load Balancer integration in future

## Author
**Bhavana**

Backend Developer Intern Assignment Project
