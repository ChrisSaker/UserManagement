import React from "react";
import Button from "../../atoms/Button";
import type { ActionButtonsProps } from "./ActionButtons.types";
import {
  PlusIcon,
  ArrowRightOnRectangleIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/outline";
import { useThemeStore } from "../../../store/themeStore";

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onCreateUser,
  onLogout,
  onToggleTheme,
}) => {
  const { theme } = useThemeStore(); // get current theme
  const isDark = theme === "dark";

  return (
    <div className="flex items-center space-x-2">
      <Button
        label="Create User"
        onClick={onCreateUser}
        variant="primary"
        icon={<PlusIcon className="w-5 h-5" />}
      />

      <Button
        label="Logout"
        onClick={onLogout}
        variant="danger"
        icon={<ArrowRightOnRectangleIcon className="w-5 h-5" />}
        iconPosition="right"
      />

      <button
        onClick={onToggleTheme}
        className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
      >
        {isDark ? (
          <SunIcon className="w-5 h-5 text-yellow-400" />
        ) : (
          <MoonIcon className="w-5 h-5 text-gray-700" />
        )}
      </button>
    </div>
  );
};

export default ActionButtons;
