import React from "react";
import type { DeleteModalProps } from "./DeleteModal.types";
import { useThemeStore } from "../../../store/themeStore";
import Button from "../../atoms/Button";

const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  title = "Confirm Deletion",
  message = "Are you sure you want to delete this item? This action cannot be undone.",
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const { theme } = useThemeStore();
  const isDark = theme === "dark";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div
        className={`rounded-lg shadow-lg w-full max-w-md p-6 animate-fade-in
          ${isDark ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
      >
        <h2
          className={`text-lg font-semibold mb-3 ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-sm mb-6 ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {message}
        </p>

        <div className="flex justify-end gap-3">
          <Button
            label="Cancel"
            onClick={onCancel}
            disabled={loading}
            variant="primary-card"
            className={isDark ? "bg-gray-700 text-white hover:bg-gray-600" : ""}
          />

          <Button
            label={loading ? "Deleting..." : "Delete"}
            onClick={onConfirm}
            disabled={loading}
            variant="danger-card"
            className={isDark ? "bg-red-600 text-white hover:bg-red-500" : ""}
          />
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
