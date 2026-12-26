# TaskFlow – Task Management Backend API

TaskFlow is a collaborative task management backend API inspired by platforms like Trello and Asana. It allows users to create projects, collaborate with team members, assign tasks, and track project progress.

The backend is built using Node.js, Express.js, and MongoDB, with JWT-based authentication.

## 🚀 Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication and authorization
- **bcrypt** – Password hashing
- **Cloudinary** – Image uploads (integration pending)
- **Multer** – File handling
- **Postman** – API testing

## ✨ Features

### Authentication
- User registration
- Login with email or username
- Password hashing using bcrypt
- JWT access token generation
- JWT refresh token generation
- Refresh token storage in database
- User logout
- Protected routes using JWT middleware

### Project Management (Planned)
- Create, update, delete, and retrieve projects
- Add and remove project members
- Project ownership and member authorization

### Task Management (Planned)
- Create, update, delete, and retrieve tasks
- Assign tasks to project members
- Set task priorities
- Track task status
- Set due dates

### Additional Features (Planned)
- Search, filtering, sorting, and pagination
- Dashboard statistics using MongoDB aggregation
- Cloudinary image uploads
- Centralized error handling
- API validation

## 📁 Project Structure

```text
src/
├── controllers/
│   ├── user.controller.js
│   ├── project.controller.js
│   └── task.controller.js
│
├── db/
│   └── index.js
│
├── middlewares/
│   ├── auth.middleware.js
│   └── upload.middleware.js
│
├── models/
│   ├── user.model.js
│   ├── project.model.js
│   └── task.model.js
│
├── routes/
│   ├── user.routes.js
│   ├── project.routes.js
│   └── task.routes.js
│
├── utils/
│   ├── ApiError.js
│   ├── ApiResponse.js
│   ├── asyncHandler.js
│   └── cloudinary.js
│
├── app.js
└── index.js
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project directory

```bash
cd task-management-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Never commit your `.env` file to GitHub.

### 5. Run the development server

```bash
npm run dev
```

Server runs at:

```text
http://localhost:8000
```

## 🔐 Authentication API

Base URL:

```text
http://localhost:8000/api/v1/users
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login user |
| POST | `/logout` | Logout authenticated user |

## 🧪 API Testing

All implemented endpoints are tested using Postman.

Testing includes:
- Successful user registration
- Duplicate email and username validation
- Missing required fields
- Successful login
- Incorrect password
- Non-existing user
- JWT token generation

## 📌 Project Status

**Currently in development.**

Authentication and basic user management are being implemented first. Project management, task management, and additional features will be added progressively.

## 🎯 Project Goal

The goal of TaskFlow is to build a practical backend application while improving understanding of:

- REST API development
- Authentication and authorization
- MongoDB database design
- Mongoose relationships
- Middleware and error handling
- Backend architecture
- API testing and deployment

---

**Built as a learning project to develop practical backend engineering skills.**
