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
