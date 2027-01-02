# TaskFlow – Collaborative Task & Project Management

TaskFlow is a full-stack MERN task and project management application that helps individuals, students, and small teams organize projects, collaborate with members, assign tasks, and track progress from a clean workspace.

## Tech Stack

### Frontend
- **React 19** + **Vite 8**
- **Tailwind CSS v4** with centralized light & dark theme tokens
- **IBM Plex Sans** (`@fontsource/ibm-plex-sans`)
- **React Router DOM v7**
- **Axios** (cookie-based auth with `withCredentials`)
- **React Hot Toast**
- Custom inline SVG icon set

### Backend
- **Node.js** + **Express 5**
- **MongoDB** + **Mongoose**
- **JWT** access & refresh tokens (HTTP-only cookies)
- **bcrypt** password hashing
- **Zod** request validation
- **Cookie Parser**, **CORS**
- **Multer** + **Cloudinary** (avatar upload integration planned)

## Features

### Authentication & Profile
- User registration and login (email or username)
- Persistent HTTP-only cookie sessions with protected routes
- Logout and refresh-token rotation endpoint
- View profile, copy shareable User ID, update full name & email, and change password

### Dashboard
- Live MongoDB aggregation statistics (Total Projects, Total Tasks, In Progress, Completed)
- Recent Projects with real task completion progress
- My Tasks / Recent Tasks overview with quick completion toggle
- Empty states, loading skeletons, and retryable error handling

### Project Management
- Create, list, search, and filter projects (`All`, `Owned by me`, `Shared with me`)
- Project Details view with progress bar and status breakdown
- Owner-only edit, delete (with confirmation dialog), add member (by User ID), and remove member actions

### Task Management
- Create, edit, delete, and assign tasks inside projects or from **My Tasks**
- Status tracking (`todo`, `in-progress`, `completed`) and priority levels (`low`, `medium`, `high`)
- Due dates with overdue highlighting
- Search, filter (scope, project, status, priority), and sorting

### UI & Experience
- Warm-neutral restrained design system with **Light & Dark mode** (persisted in `localStorage`, respects OS preference)
- Responsive desktop sidebar, tablet/mobile slide-over drawer, and keyboard-accessible modals

## Project Structure

```text
Revision/
├── backend/
│   ├── src/
│   │   ├── controllers/      # user, project, task, dashboard
│   │   ├── db/               # MongoDB connection
│   │   ├── middlewares/      # auth (JWT), validate (Zod), multer
│   │   ├── models/           # User, Project, Task schemas
│   │   ├── routes/           # Express routers
│   │   ├── utils/            # ApiError, ApiResponse, asyncHandler, cloudinary
│   │   ├── validators/       # Zod validation schemas
│   │   ├── app.js            # Express app, CORS, routes, global error handler
│   │   └── index.js          # Server entrypoint
│   └── .env.example
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/       # ui/, common/, projects/, tasks/
│   │   ├── context/          # AuthContext, ThemeContext
│   │   ├── hooks/            # useAuth, useTheme
│   │   ├── layouts/          # AppLayout, AuthLayout
│   │   ├── pages/            # auth/, dashboard/, projects/, tasks/, profile/
│   │   ├── services/         # Axios client + auth, project, task, dashboard APIs
│   │   ├── utils/            # Date formatting helpers
│   │   ├── App.jsx
│   │   ├── index.css         # Tailwind v4 @theme light/dark tokens
│   │   └── main.jsx
│   ├── .env.example
│   ├── vercel.json           # SPA rewrite rule for production hosting
│   └── vite.config.js        # Dev proxy (/api -> http://localhost:8000)
└── README.md
```

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Atharv-Tingane/Backend_Rev.git
cd Backend_Rev
```

### 2. Configure & start the backend
```bash
cd backend
npm install
```

Create `backend/.env` (see `backend/.env.example`):
```env
PORT=8000
NODE_ENV=development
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

Start the backend server:
```bash
npm run dev
```

### 3. Configure & start the frontend
In a second terminal:
```bash
cd frontend
npm install
```

Create `frontend/.env` (see `frontend/.env.example`):
```env
# Local dev uses the Vite proxy in vite.config.js -> http://localhost:8000
VITE_API_BASE_URL=/api/v1
```

Start the Vite dev server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

Base URL: `http://localhost:8000/api/v1`

### Users & Authentication
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/users/register` | No | Register a new user |
| POST | `/users/login` | No | Login with email or username |
| POST | `/users/refresh-token` | Cookie/Body | Refresh access token |
| POST | `/users/logout` | Yes | Logout and clear cookies |
| GET | `/users/current-user` | Yes | Get authenticated user |
| PATCH | `/users/update-account` | Yes | Update full name and email |
| POST | `/users/change-password` | Yes | Change account password |

### Projects
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/projects` | Yes | Create project |
| GET | `/projects` | Yes | List accessible projects |
| GET | `/projects/:projectId` | Yes | Get project details |
| PATCH | `/projects/:projectId` | Yes (Owner) | Update project |
| DELETE | `/projects/:projectId` | Yes (Owner) | Delete project and its tasks |
| POST | `/projects/:projectId/members` | Yes (Owner) | Add member by `userId` |
| DELETE | `/projects/:projectId/members/:memberId` | Yes (Owner) | Remove project member |

### Tasks
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/tasks` | Yes | Create task inside a project |
| GET | `/tasks/project/:projectId` | Yes | List project tasks (filter, sort, paginate) |
| GET | `/tasks/:taskId` | Yes | Get task details |
| PATCH | `/tasks/:taskId` | Yes | Update task |
| DELETE | `/tasks/:taskId` | Yes | Delete task |

### Dashboard
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| GET | `/dashboard/stats` | Yes | Aggregated workspace statistics |

## Deployment Notes
- **Frontend (`frontend/`)**: Build with `npm run build`, output directory `dist`, and set `VITE_API_BASE_URL` to your deployed backend URL (e.g., `https://api.example.com/api/v1`). `frontend/vercel.json` handles SPA route rewrites.
- **Backend (`backend/`)**: Start with `npm start`, set `NODE_ENV=production`, and set `CORS_ORIGIN` to your deployed frontend URL (no trailing slash). Production cookies use `httpOnly`, `secure: true`, and `sameSite: "none"`.

## Future Enhancements
- Populate user names/avatars on project and task API responses
- Global `GET /tasks` endpoint for cross-project querying
- User search/lookup for adding project members by email or username
- Cloudinary avatar upload UI
- Automated tests
