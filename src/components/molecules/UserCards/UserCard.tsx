import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { deleteUser } from "../../../api/usersApi";
import { useAuthStore } from "../../../store/authStore";
import Button from "../../atoms/Button";
import DeleteModal from "../../molecules/DeleteModal/DeleteModal";
import type { UserCardProps } from "./UserCard.types";

const UserCard: React.FC<UserCardProps> = ({
  id,
  firstName,
  lastName,
  email,
  status,
  dateOfBirth,
  darkMode,
}) => {
  const [isModalOpen, setModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const deleteUserMutation = useMutation({
    mutationFn: (userId: string) => deleteUser(userId),
    onSuccess: () => {
      toast.success("User deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setModalOpen(false);
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to delete user.");
    },
  });

  const handleDelete = () => {
    deleteUserMutation.mutate(id);
  };

  const handleEdit = () => {
    navigate(`/dashboard/edit/${id}`);
  };

  return (
    <div
      className={`max-w-[450px] shadow-md rounded-lg p-10 mb-4 flex flex-col items-center text-center ${
        darkMode ? "bg-gray-600" : "bg-white"
      }`}
    >
      <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-semibold mb-4">
        {firstName.charAt(0)}
      </div>

      <div className="text-start w-full">
        <h3
          className={`${
            darkMode ? "text-white" : "text-gray-900"
          } font-bold text-xl`}
        >
          {firstName} {lastName}
        </h3>
        <p
          className={`
    ${darkMode ? "text-gray-300" : "text-gray-600"} 
    text-md 
    break-words 
    w-full
  `}
        >
          Email: {email}
        </p>
        <p
          className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-md`}
        >
          Status: {status}
        </p>
        <p
          className={`${darkMode ? "text-gray-300" : "text-gray-600"} text-md`}
        >
          Date of Birth: {dateOfBirth}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mt-4 justify-end w-full">
        <Button
          label="Edit"
          icon={<FaEdit />}
          variant="primary-card"
          onClick={handleEdit}
        />

        <Button
          label="Delete"
          icon={<FaTrash />}
          variant="danger-card"
          onClick={() => setModalOpen(true)}
        />
      </div>

      <DeleteModal
        isOpen={isModalOpen}
        title="Delete User"
        message={`Are you sure you want to delete "${firstName}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setModalOpen(false)}
        loading={deleteUserMutation.isPending}
      />
    </div>
  );
};

export default UserCard;
