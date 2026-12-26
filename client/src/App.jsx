import Goals from "./pages/Goals";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Distractions from "./pages/Distractions";

import SessionHistory from "./pages/SessionHistory";

import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import StudyTimer from "./pages/StudyTimer";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    {/* Default Route */}
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    {/* Public Routes */}
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/subjects"
                        element={<Subjects />}
                    />

                    <Route
                        path="/sessions"
                        element={<StudyTimer />}
                    />

                    <Route
                        path="/history"
                        element={<SessionHistory />}
                    />

                    <Route
                        path="/distractions"
                        element={<Distractions />}
                    />
                    </Route>

                        <Route path="/goals" 
                        element={<Goals />} 
                    />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
