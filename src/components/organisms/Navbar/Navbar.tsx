import React from "react";
import Logo from "../../atoms/Logo";
import ActionButtons from "../../molecules/ActionButtons";
import type { NavbarProps } from "./Navbar.types";

const Navbar: React.FC<NavbarProps> = ({
  onCreateUser,
  onLogout,
  onToggleTheme,
  darkMode,
}) => {
  return (
    <header
      className={`flex items-center justify-between px-8 py-8 shadow ${
        darkMode ? "bg-gray-800 text-white" : "bg-primary text-black"
      }`}
    >
      <Logo title="User Management" />

      <div className="flex items-center gap-4">
        <ActionButtons
          onCreateUser={onCreateUser}
          onLogout={onLogout}
          onToggleTheme={onToggleTheme}
        />
      </div>
    </header>
  );
};

export default Navbar;
