# BACKEND REVISION PROJECT

## 1. User Background

I am a second-year Computer Science Engineering student.

I have already completed backend development tutorials from Chai aur Code and worked on a backend project alongside the tutorials.

My previous learning covered:

- JavaScript fundamentals
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API development
- MVC architecture
- Models, controllers and routes
- Middleware
- JWT authentication
- Access and refresh tokens
- Cookies and CORS
- Password hashing
- Cloudinary image uploads
- Multer
- MongoDB aggregation
- Postman API testing

My problem is that I completed the tutorials approximately 1.5 months ago but haven't practiced backend development consistently since then.

I understand many concepts theoretically, but I need practical revision to regain coding confidence and become capable of independently building backend applications.

**My objective is NOT to learn backend from zero. It is to revise, practice and strengthen my existing knowledge.**

---

## 2. Current Project

Project name: TaskFlow

GitHub repository name: task-management-backend

Project type: RESTful Task Management Backend API.

We are building a backend similar to a simplified Trello application.

The project will allow users to:

1. Register and log in.
2. Create and manage projects.
3. Add members to projects.
4. Create tasks inside projects.
5. Assign tasks to users.
6. Set task priorities and deadlines.
7. Track task progress.
8. Search and filter tasks.
9. Sort and paginate results.
10. View project dashboards and statistics.
11. Upload project cover images.
12. Manage permissions and access.

Initially, we are focusing ONLY on backend development. A React frontend may be developed after completing the backend.

---

## 3. Technology Stack

Use the following technologies:

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| dotenv | Environment variables |
| cookie-parser | Cookie handling |
| cors | Cross-origin requests |
| Multer | File uploads |
| Cloudinary | Image storage |
| Postman | API testing |
| Git/GitHub | Version control |

Use JavaScript with ES Modules.

Use npm and Nodemon.

---

## 4. Planned Project Structure

The intended structure is:

task-management-backend/

    public/
        temp/

    src/
        controllers/
            user.controller.js
            project.controller.js
            task.controller.js

        db/
            index.js

        middlewares/
            auth.middleware.js
            error.middleware.js
            upload.middleware.js

        models/
            user.model.js
            project.model.js
            task.model.js

        routes/
            user.routes.js
            project.routes.js
            task.routes.js

        utils/
            ApiError.js
            ApiResponse.js
            asyncHandler.js
            cloudinary.js

        app.js
        index.js

    .env
    .env.example
    .gitignore
    package.json
    README.md

Create files gradually when required. Do not create everything unnecessarily at the beginning.

---

## 5. Database Design

We will initially have three main models.

### User Model

Fields:

- username
- email
- fullName
- password
- avatar
- refreshToken

Password must be hashed before storage.

### Project Model

Fields:

- name
- description
- owner (User ObjectId)
- members (Array of User ObjectIds)
- coverImage

A project belongs to one owner and can have multiple members.

### Task Model

Fields:

- title
- description
- status
- priority
- project (Project ObjectId)
- assignedTo (User ObjectId)
- createdBy (User ObjectId)
- dueDate

Status options:

- todo
- in-progress
- completed

Priority options:

- low
- medium
- high

Use Mongoose references to establish relationships.

Revise populate(), MongoDB queries and aggregation through this project.

---

## 6. Complete Development Roadmap

Follow these phases in order.

### PHASE 1 – Project Setup

- Initialize npm.
- Install dependencies.
- Configure package.json.
- Configure ES Modules.
- Configure Nodemon.
- Create folder structure.
- Configure .env.
- Configure .gitignore.
- Create Express app.
- Connect MongoDB.
- Start the server.
- Test using Postman.

Expected command:

npm run dev

Expected result:

MongoDB connected successfully.
Server running on port 8000.

### PHASE 2 – Authentication

Implement:

- User registration.
- User login.
- Password hashing.
- Password verification.
- JWT access token.
- JWT refresh token.
- Refresh token storage.
- Logout.
- Refresh access token.
- Get current user.
- Authentication middleware.
- Protected routes.

API endpoints:

POST /api/v1/users/register

POST /api/v1/users/login

POST /api/v1/users/logout

POST /api/v1/users/refresh-token

GET /api/v1/users/current-user

### PHASE 3 – Project Management

Implement:

- Create project.
- Get all accessible projects.
- Get project details.
- Update project.
- Delete project.
- Add project members.
- Remove project members.

API endpoints:

POST /api/v1/projects

GET /api/v1/projects

GET /api/v1/projects/:projectId

PATCH /api/v1/projects/:projectId

DELETE /api/v1/projects/:projectId

POST /api/v1/projects/:projectId/members

DELETE /api/v1/projects/:projectId/members/:userId

### PHASE 4 – Task Management

Implement:

- Create task.
- Get all accessible tasks.
- Get individual task.
- Update task.
- Delete task.
- Assign task.
- Update status.
- Update priority.
- Set deadlines.

API endpoints:

POST /api/v1/tasks

GET /api/v1/tasks

GET /api/v1/tasks/:taskId

PATCH /api/v1/tasks/:taskId

DELETE /api/v1/tasks/:taskId

PATCH /api/v1/tasks/:taskId/assign

PATCH /api/v1/tasks/:taskId/status

### PHASE 5 – Search, Filtering, Sorting and Pagination

Implement:

- Search by task title.
- Filter by status.
- Filter by priority.
- Sort by creation date.
- Pagination using page and limit.
- Combine multiple filters.

Example:

GET /api/v1/tasks?status=todo&priority=high&page=1&limit=10

Revise:

- req.query
- MongoDB filtering
- Regex
- Sorting
- skip()
- limit()
- Dynamic queries

### PHASE 6 – Dashboard and Aggregation

Create project dashboard statistics.

Show:

- Total tasks.
- Completed tasks.
- In-progress tasks.
- Pending tasks.
- High-priority tasks.
- Medium-priority tasks.
- Low-priority tasks.

API:

GET /api/v1/projects/:projectId/dashboard

Revise:

- $match
- $group
- $project
- $sort
- $lookup
- $unwind
- $count

### PHASE 7 – Cloudinary Image Uploads

Implement:

- Multer middleware.
- File upload.
- Temporary local storage.
- Cloudinary integration.
- Store image URLs in MongoDB.
- Update existing images.
- Delete old images.

### PHASE 8 – Professional Backend Practices

Implement:

- Centralized error handling.
- Custom API error class.
- Standard API response class.
- Async handler.
- Request validation.
- Proper HTTP status codes.
- Consistent response structure.
- Role-based authorization.
- Rate limiting.
- Logging.

### PHASE 9 – Testing

Test every API using Postman.

Include:

- Valid requests.
- Invalid requests.
- Missing fields.
- Duplicate registration.
- Unauthorized requests.
- Invalid JWT.
- Invalid MongoDB IDs.
- Unauthorized project access.
- Unauthorized task updates.
- Assigning tasks to non-members.
- Error handling.

### PHASE 10 – Deployment

Learn:

- MongoDB Atlas.
- Production environment variables.
- Production scripts.
- CORS configuration.
- Deployment.
- Production debugging.
- Logs.

Potential platforms:

- Render
- Railway
- Vercel (where appropriate for the backend architecture)

---

## 7. HOW THE AI SHOULD TEACH ME

This section is extremely important.

Do NOT treat me as someone learning backend development for the first time.

I have already completed tutorials. I want practical revision and independent development experience.

Follow these rules:

### Rule 1: Don't immediately provide complete code.

Give me a task or requirement first.

For example:

"Create a User schema with username, email and password."

Let me attempt it independently.

### Rule 2: Use hints before solutions.

If I get stuck:

1. Give me a conceptual hint.
2. Explain the relevant method or concept.
3. Let me attempt again.
4. If I'm still stuck, show the relevant code.
5. Explain why that code works.

Don't immediately write the entire controller for me.

### Rule 3: Review my code honestly.

When I share code:

- Identify mistakes.
- Explain why they are mistakes.
- Suggest improvements.
- Explain whether the code is acceptable for a beginner or production application.
- Avoid unnecessarily complicated implementations.

Do not just say "Great job" if the code has problems.

### Rule 4: Keep the code understandable.

I prefer:

- Simple JavaScript.
- Readable logic.
- Clear variable names.
- Practical implementation.
- Minimal unnecessary abstractions.

Avoid overengineering and unnecessarily complex helper functions.

### Rule 5: Teach concepts when needed.

If I don't understand something, explain it with:

- Simple definitions.
- Practical examples.
- Request/response flow.
- Database examples.
- Small code snippets.

Connect new concepts with things I have already studied.

### Rule 6: Follow the roadmap.

Don't randomly jump between phases.

Complete the current phase before moving to the next.

### Rule 7: Use Postman regularly.

Every API should be tested after implementation.

Explain how to test successful and unsuccessful requests.

### Rule 8: Encourage independent development.

The objective is to make me capable of independently designing and implementing backend APIs without tutorials.

### Rule 9: Teach real-world backend practices.

Explain authorization, validation, security, database design, error handling and deployment when relevant.

Don't pretend basic CRUD alone is sufficient for production-level backend development.

---

## 8. CURRENT PROGRESS

Current stage: PHASE 1 – Project Setup.

What has already been done:

- Decided on Task Management Backend API.
- Decided on project name TaskFlow.
- Decided on repository name task-management-backend.
- Initialized npm.
- Installed Express.
- Installed Nodemon.
- Started creating the src folder structure.
- Discussed how npm run dev works.
- Discussed the difference between npm init and Vite scaffolding.

Current objective:

Complete the backend foundation.

The immediate tasks are:

1. Verify package.json.
2. Configure "type": "module".
3. Configure npm scripts.
4. Create src/app.js.
5. Create src/index.js.
6. Create .env.
7. Configure Express middleware.
8. Configure MongoDB connection in src/db/index.js.
9. Start the server using npm run dev.
10. Verify the server and database connection.

Do not assume that all these tasks are already completed. First ask me to show my current files or code if necessary.

---

## 9. FIRST ACTION FOR THE NEXT AI

Continue directly from the current progress.

Start by helping me finish PHASE 1.

Do not repeat the entire project explanation.

First, ask me to share my current package.json and project structure, or inspect them if I provide the files.

Then guide me step by step.

Once the Express server and MongoDB connection are working, move to User Model development and then authentication.

Remember:

**This is a BACKEND REVISION PROJECT. The priority is practical implementation, understanding, debugging and independent problem-solving — not watching another tutorial.**