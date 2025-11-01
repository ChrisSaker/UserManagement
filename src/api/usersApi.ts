import { useAuthStore } from "../store/authStore";
import type { AddUserFormData } from "../components/molecules/AddUserForm/AddUserForm.types";

const BASE_URL = "http://localhost:5173/api/users";
const token = useAuthStore.getState().token;

export const getUsers = async (search: string = "") => {
  const token = useAuthStore.getState().token;
  const response = await fetch(`${BASE_URL}?search=${search}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to fetch users");
  }

  const data = await response.json();
  return data?.result?.data?.users || [];
};


export const deleteUser = async (id: string) => {
  const token = useAuthStore.getState().token;

  const response = await fetch(`http://localhost:5173/api/users/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to delete user");
  }

  const data = await response.json();
  return data?.result || data;
};

export const addUser = async (data: AddUserFormData) => {
  const token = useAuthStore.getState().token;

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to add user");
  }

  return response.json();
};

export const updateUser = async ({ id, data }: { id: string; data: AddUserFormData }) => {
  const res = await fetch(`/api/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
     },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

export const fetchUserById = async (id: string) => {
  const res = await fetch(`http://localhost:5173/api/users/${id}`,{
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
});

  if (!res.ok) throw new Error("Failed to fetch user");

  const data = await res.json();

  return data.result?.data?.user;
};


