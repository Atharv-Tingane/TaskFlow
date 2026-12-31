# TaskFlow – Collaborative Task Management Backend API

TaskFlow is a collaborative task management backend API inspired by platforms like Trello and Asana. It allows users to create projects, collaborate with team members, assign tasks, and track project progress.

Built using Node.js, Express.js, MongoDB, and Mongoose, TaskFlow provides RESTful APIs with JWT-based authentication, role-based authorization, and request validation.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **MongoDB Atlas** – NoSQL database
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication
- **bcrypt** – Password hashing
- **Zod** – Request validation
- **Multer** – File handling
- **Cloudinary** – Image storage integration
- **Cookie Parser** – Cookie handling
- **Postman** – API testing

## Features

### 1. Authentication & User Management

- User registration
- Login using email or username
- Password hashing using bcrypt
- JWT access token generation
- JWT refresh token generation
- Refresh token management
- User logout
- Protected routes using authentication middleware
- Get current user details
- Update account details
- Change password

### 2. Project Management

- Create projects
- Retrieve projects belonging to the logged-in user
- Get project details
- Update projects
- Delete projects
- Add members to projects
- Remove members from projects
- Project ownership and member-based authorization

### 3. Task Management

- Create tasks inside projects
- Retrieve tasks belonging to a project
- Get individual task details
- Update tasks
- Delete tasks
- Assign tasks to project members
- Set task priorities:
  - Low
  - Medium
  - High
- Track task status:
  - Todo
  - In Progress
  - Completed
- Set task due dates
- Filter tasks by status, priority, and assigned user
- Sort and paginate task results

### 4. Dashboard Statistics

Dashboard statistics are generated using MongoDB aggregation pipelines.

Available statistics include:

- Total projects
- Total tasks
- Completed tasks
- Pending tasks
- Tasks in progress
- High-priority tasks
- Overdue tasks

### 5. Validation & Authorization

- Request validation using Zod
- MongoDB ObjectId validation
- Protected API routes
- Project owner permissions
- Project member permissions
- Task assignment restrictions
- Mongoose schema validation

## Project Structure

```text
src/
├── controllers/
│   ├── user.controller.js
│   ├── project.controller.js
│   ├── task.controller.js
│   └── dashboard.controller.js
│
├── db/
│   └── index.js
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── validate.middleware.js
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
│   ├── task.routes.js
│   └── dashboard.routes.js
│
├── validators/
│   ├── user.validator.js
│   ├── project.validator.js
│   └── task.validator.js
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

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Atharv-Tingane/TaskFlow.git
```

### 2. Navigate to the project directory

```bash
cd TaskFlow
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

CORS_ORIGIN=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Replace the placeholder values with your actual credentials.

Never commit your `.env` file to GitHub.

### 5. Run the development server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:8000
```

### 6. Run in production

```bash
npm start
```

## API Endpoints

Base URL:

```text
http://localhost:8000/api/v1
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a user |
| POST | `/users/login` | Login |
| POST | `/users/logout` | Logout |
| GET | `/users/current-user` | Get current user |

### Project APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/projects` | Create project |
| GET | `/projects` | Get user's projects |
| GET | `/projects/:projectId` | Get project details |
| PATCH | `/projects/:projectId` | Update project |
| DELETE | `/projects/:projectId` | Delete project |
| POST | `/projects/:projectId/members` | Add project member |
| DELETE | `/projects/:projectId/members/:memberId` | Remove project member |

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create task |
| GET | `/tasks/project/:projectId` | Get project tasks |
| GET | `/tasks/:taskId` | Get task details |
| PATCH | `/tasks/:taskId` | Update task |
| DELETE | `/tasks/:taskId` | Delete task |

### Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/stats` | Get dashboard statistics |

All protected endpoints require valid authentication.

## API Testing

API endpoints are tested using Postman.

Testing covers:

- User registration and login
- Authentication and protected routes
- Project CRUD operations
- Adding and removing project members
- Task CRUD operations
- Task assignment and authorization
- Filtering, sorting, and pagination
- Dashboard aggregation
- Request validation using Zod

## Future Improvements

- React frontend integration
- Cloudinary image upload completion
- Backend deployment
- Automated API testing
- Improved error handling
- Database transactions where appropriate

## Learning Objectives

This project was built to gain practical experience with:

- REST API development
- Node.js and Express.js
- MongoDB database design
- Mongoose relationships and queries
- Authentication and authorization
- JWT and refresh token workflows
- Middleware architecture
- Request validation using Zod
- MongoDB aggregation pipelines
- API testing and debugging

---

**Built as a learning project to develop practical backend engineering skills.**
