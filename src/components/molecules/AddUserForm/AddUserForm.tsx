import {
  CalendarIcon,
  EnvelopeIcon,
  UserIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { addUser, updateUser } from "../../../api/usersApi";
import type { AddUserFormData, AddUserFormProps } from "./AddUserForm.types";
import { AddUserSchema } from "./AddUserForm.types";
import { useThemeStore } from "../../../store/themeStore";

const AddUserForm: React.FC<AddUserFormProps> = ({
  onSuccess,
  initialData,
}) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { theme } = useThemeStore();
  const isDark = theme === "dark";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<AddUserFormData>({
    resolver: zodResolver(AddUserSchema),
    defaultValues: initialData || {
      firstName: "",
      lastName: "",
      email: "",
      dateOfBirth: "",
      status: "active",
    },
    mode: "onChange",
  });

  const userMutation = useMutation({
    mutationFn: (data: AddUserFormData) =>
      initialData
        ? updateUser({ id: (initialData as any).id, data })
        : addUser(data),
    onSuccess: () => {
      toast.success(initialData ? "User updated!" : "User added!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      reset();
      onSuccess?.();
      navigate("/dashboard");
    },
    onError: (err: any) => {
      toast.error(err.message || "Something went wrong");
    },
  });

  const onSubmit = (data: AddUserFormData) => {
    userMutation.mutate(data);
  };

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        status: initialData.status?.toLowerCase() as
          | "active"
          | "inactive"
          | "locked",
      });
    }
  }, [initialData, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`w-full max-w-xl shadow-2xl rounded-2xl p-10 space-y-8 border
        ${
          isDark
            ? "bg-gray-900 text-white border-gray-700"
            : "bg-white text-black border-gray-100"
        }`}
    >
      <div className="flex flex-col items-center">
        <div
          className={
            isDark
              ? "bg-gray-800 p-4 rounded-full mb-4"
              : "bg-blue-100 p-4 rounded-full mb-4"
          }
        >
          <UserPlusIcon
            className={
              isDark ? "w-9 h-9 text-yellow-400" : "w-9 h-9 text-blue-600"
            }
          />
        </div>
        <h2
          className={
            isDark
              ? "text-3xl font-bold text-white"
              : "text-3xl font-bold text-gray-800"
          }
        >
          {initialData ? "Edit User" : "Add New User"}
        </h2>
        <p
          className={
            isDark
              ? "text-gray-300 text-base mt-1"
              : "text-gray-500 text-base mt-1"
          }
        >
          Fill in the user details below
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            className={
              isDark
                ? "block text-base font-medium text-gray-300 mb-2"
                : "block text-base font-medium text-gray-700 mb-2"
            }
          >
            First Name
          </label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              {...register("firstName")}
              placeholder="John"
              className={`w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2
                ${
                  isDark
                    ? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-400"
                    : "border-gray-300 bg-white text-black focus:ring-blue-500"
                }`}
            />
          </div>
          {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label
            className={
              isDark
                ? "block text-base font-medium text-gray-300 mb-2"
                : "block text-base font-medium text-gray-700 mb-2"
            }
          >
            Last Name (Optional)
          </label>
          <input
            {...register("lastName")}
            placeholder="Doe"
            className={`w-full rounded-lg px-4 py-3 border focus:outline-none focus:ring-2
              ${
                isDark
                  ? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-400"
                  : "border-gray-300 bg-white text-black focus:ring-blue-500"
              }`}
          />
        </div>
      </div>

      <div>
        <label
          className={
            isDark
              ? "block text-base font-medium text-gray-300 mb-2"
              : "block text-base font-medium text-gray-700 mb-2"
          }
        >
          Email
        </label>
        <div className="relative">
          <EnvelopeIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input
            {...register("email")}
            placeholder="example@email.com"
            className={`w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2
              ${
                isDark
                  ? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-400"
                  : "border-gray-300 bg-white text-black focus:ring-blue-500"
              }`}
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            className={
              isDark
                ? "block text-base font-medium text-gray-300 mb-2"
                : "block text-base font-medium text-gray-700 mb-2"
            }
          >
            Date of Birth
          </label>
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="date"
              {...register("dateOfBirth")}
              className={`w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2
                ${
                  isDark
                    ? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-400"
                    : "border-gray-300 bg-white text-black focus:ring-blue-500"
                }`}
            />
          </div>
          {errors.dateOfBirth && (
            <p className="text-red-500 text-sm mt-1">
              {errors.dateOfBirth.message}
            </p>
          )}
        </div>

        <div>
          <label
            className={
              isDark
                ? "block text-base font-medium text-gray-300 mb-2"
                : "block text-base font-medium text-gray-700 mb-2"
            }
          >
            Status
          </label>
          <select
            {...register("status")}
            className={`w-full rounded-lg px-4 py-3 border focus:outline-none focus:ring-2
              ${
                isDark
                  ? "border-gray-700 bg-gray-800 text-white focus:ring-yellow-400"
                  : "border-gray-300 bg-white text-black focus:ring-blue-500"
              }`}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="locked">Locked</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid || userMutation.isPending}
        className={`w-full py-4 rounded-lg font-semibold text-white text-base transition-all duration-300 shadow-md
          ${
            isValid
              ? isDark
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-300 cursor-not-allowed"
          }`}
      >
        {userMutation.isPending
          ? "Saving..."
          : initialData
          ? "Update User"
          : "Add User"}
      </button>
    </form>
  );
};

export default AddUserForm;
