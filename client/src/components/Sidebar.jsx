import { NavLink, useNavigate } from "react-router-dom";
import {
    AlertTriangle,
    LayoutDashboard,
    BookOpen,
    Timer,
    History,
    LogOut,
    Target
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Subjects",
            path: "/subjects",
            icon: BookOpen
        },
        {
            name: "Study Timer",
            path: "/sessions",
            icon: Timer
        },
        {
            name: "Session History",
            path: "/history",
            icon: History
        },
        {   name: "Distractions",
            path: "/distractions", 
            icon: AlertTriangle 
        },
        {
            name: "Goals & Streaks",
            path: "/goals",
            icon: Target
        }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>StudyFlow</h2>
                <p>STUDY SMARTER</p>
            </div>

            <nav className="sidebar-nav">
                <p className="sidebar-label">MENU</p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <button className="sidebar-logout" onClick={handleLogout}>
                <LogOut size={19} />
                <span>Logout</span>
            </button>
        </aside>
    );
};

export default Sidebar;
