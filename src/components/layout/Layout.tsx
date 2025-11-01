import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../organisms/Navbar";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";

const Layout: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleCreateUser = () => navigate("/dashboard/new");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 text-black dark:bg-gray-900 dark:text-white">
      <Navbar
        onCreateUser={handleCreateUser}
        onLogout={handleLogout}
        onToggleTheme={toggleTheme}
        darkMode={theme === "dark"}
      />
      <main>
        <Outlet context={{ darkMode: theme === "dark" }} />
      </main>
    </div>
  );
};

export default Layout;
