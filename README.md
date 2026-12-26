# StudyFlow – Study Session & Productivity Tracker

StudyFlow is a full-stack MERN application designed to help students manage their study sessions, organize subjects, track distractions, and monitor their learning productivity through goals and analytics.

## Features

- **User Authentication:** Secure registration and login using JWT and bcrypt password hashing.
- **Dashboard:** View study statistics, completed sessions, subjects, distractions, and weekly activity.
- **Subject Management:** Create, view, update, and delete study subjects.
- **Study Timer:** Start, pause, resume, and complete study sessions.
- **Session History:** View previously completed study sessions and their details.
- **Distraction Tracking:** Record distractions with reasons and durations.
- **Goals & Streaks:** Set daily and weekly study targets and monitor progress.
- **Analytics:** Track study time and productivity through visual charts.
- **Protected Routes:** Restrict application features to authenticated users.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- React Router
- Recharts
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Tools
- Visual Studio Code
- Git & GitHub
- MongoDB
- Code0 VS Code Extension

## Project Structure

```text
StudyFlow/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mandalenikita368/--StudyFlow-Web.git
cd StudyFlow
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studyflow
JWT_SECRET=your_own_secret_key
CLIENT_URL=http://localhost:5173
```

Replace `your_own_secret_key` with your own secure secret.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

All protected endpoints require a valid JWT Bearer token.

| Module | Method | Endpoint |
|---|---|---|
| Register | POST | `/api/auth/register` |
| Login | POST | `/api/auth/login` |
| Current User | GET | `/api/auth/me` |
| Subjects | GET | `/api/subjects` |
| Create Subject | POST | `/api/subjects` |
| Update Subject | PUT | `/api/subjects/:id` |
| Delete Subject | DELETE | `/api/subjects/:id` |
| Start Session | POST | `/api/sessions` |
| Session History | GET | `/api/sessions` |
| Pause Session | PATCH | `/api/sessions/:id/pause` |
| Resume Session | PATCH | `/api/sessions/:id/resume` |
| Complete Session | PATCH | `/api/sessions/:id/complete` |
| Distractions | GET | `/api/distractions` |
| Record Distraction | POST | `/api/distractions` |
| Delete Distraction | DELETE | `/api/distractions/:id` |
| Dashboard Stats | GET | `/api/dashboard/stats` |
| Get Goals | GET | `/api/goals` |
| Update Goals | PUT | `/api/goals` |
| Goal Progress | GET | `/api/goals/progress` |

## Security

- Passwords are hashed using bcryptjs.
- JWT-based authentication protects private API routes.
- User-specific records are restricted to their authenticated account.
- Environment variables are excluded from Git using `.gitignore`.

## Future Improvements

- Deploy the application for public access.
- Improve analytics and reporting.
- Add more productivity insights and study recommendations.
- Optimize frontend bundle size using code splitting.

## Author

**Nikita L. Mandale**

GitHub: [@mandalenikita368](https://github.com/mandalenikita368)

---

Built with React, Node.js, Express.js, and MongoDB.


## Code0 AI Development Experience

### Activity 1: Backend Architecture Review

- **Tool:** Code0 VS Code Extension
- **Task:** Analyzed the existing backend architecture without modifying files.
- **What Code0 helped with:**
  - Explained the Express and Mongoose layered architecture.
  - Traced the HTTP request flow from routes to controllers and models.
  - Explained authentication middleware and database configuration.
  - Identified potential improvements in validation, error handling, and separation of concerns.
- **Independent Verification:**
  - Verified route protection and controller mappings in `subjectRoutes.js`.
  - Verified JWT authentication, user lookup, and request handling in `authMiddleware.js`.
- **Outcome:** Understood the backend architecture and identified areas for future improvement. No files were modified during this activity.


### Activity 2: JWT Authentication & API Security Review

- **Tool:** Code0 VS Code Extension
- **Task:** Reviewed the existing JWT authentication and API security implementation without modifying files.
- **What Code0 helped with:**
  - Explained user registration and login workflows.
  - Explained bcrypt password hashing and password comparison.
  - Analyzed JWT generation, verification, and expiration.
  - Explained protected API routes and authenticated user identification.
  - Identified security improvements such as rate limiting, token revocation, centralized error handling, and automated security tests.
- **Independent Verification:**
  - Verified `bcrypt.hash(password, 10)` and `bcrypt.compare()` in `authController.js`.
  - Verified JWT payload, secret configuration, and seven-day expiration in `generateToken.js`.
  - Verified Bearer token extraction, JWT verification, user lookup, and `req.user` assignment in `authMiddleware.js`.
  - Verified public registration and login route mappings in `authRoutes.js`.
- **Outcome:** Understood the authentication and authorization flow and identified potential security improvements. No files were modified during the review.


### Activity 3: Study Session Timer & Duration Logic Review

- **Tool:** Code0 VS Code Extension
- **Task:** Analyzed the existing study session lifecycle and frontend timer implementation without modifying files.
- **What Code0 helped with:**
  - Explained session creation, pause, resume, and completion workflows.
  - Traced active duration calculations and explained how paused time is excluded.
  - Explained frontend-backend communication and session restoration after refresh.
  - Identified possible edge cases involving concurrent sessions, browser timing, and stale UI state.
- **Independent Verification:**
  - Verified active-segment duration accumulation and pause state updates in `studySessionController.js`.
  - Verified resume and completion behavior in `studySessionController.js`.
  - Reviewed `StudyTimer.jsx` and confirmed frontend API calls and timer restoration logic.
  - Identified an unused and incorrect `Goals` import in `StudyTimer.jsx`.
- **Outcome:** Understood the complete study session lifecycle and identified timer-related improvements. No files were modified during the Code0 review.



### Activity 4: MongoDB Schema & Data Validation Review

- **Tool:** Code0 VS Code Extension
- **Task:** Reviewed the five Mongoose models and relevant backend controllers without modifying files.
- **What Code0 helped with:**
  - Explained the structure and purpose of User, Subject, StudySession, Distraction, and Goal models.
  - Explained ObjectId references and relationships between MongoDB documents.
  - Reviewed user ownership checks and data isolation.
  - Analyzed schema validations, default values, timestamps, enums, and unique constraints.
  - Identified potential improvements in data integrity, input validation, and database indexing.
- **Independent Verification:**
  - Verified required fields, email uniqueness, password constraints, and timestamps in `User.js`.
  - Verified subject ownership references, defaults, and schema fields in `Subject.js`.
  - Verified session references, duration constraints, status enum, and timestamps in `StudySession.js`.
  - Verified distraction ownership and confirmed that negative duration is rejected by the controller, although the schema does not define `min: 0`.
  - Verified unique user-goal relationship and daily/weekly goal defaults in `Goal.js`.
  - Reviewed authentication, subject, distraction, and goal controllers to confirm their validation and ownership checks.
- **Outcome:** Gained a better understanding of Mongoose schemas, document relationships, validation, and user-specific data isolation. Identified improvements involving input type validation, referential integrity, compound indexes, and concurrent session handling. No files were modified during the review.

### Activity 5: API Testing & Error Handling Review

- **Tool:** Code0 VS Code Extension
- **Task:** Reviewed API endpoints, authentication, input validation, and error-handling implementation.
- **What Code0 helped with:**
  - Identified and explained the implemented REST API endpoints.
  - Traced authentication and user-level authorization.
  - Reviewed validation and HTTP status code handling.
  - Identified potential MongoDB ObjectId and database error-handling issues.
  - Suggested manual and automated test scenarios for important workflows.
- **Independent Verification:**
  - Verified protected route configurations and JWT authentication middleware.
  - Reviewed all backend route files and controllers.
  - Verified validation and error handling in authentication, subject, session, distraction, goal, and dashboard controllers.
  - Checked the project for automated test files and reviewed both backend and frontend package scripts.
  - Confirmed that the backend test script is currently a placeholder and no matching automated test files were found.
- **Outcome:** Understood the API structure, existing validation, and error-handling behavior. Identified missing automated tests and potential improvements in centralized error handling, input validation, and database error handling. No files were modified during the Code0 review.