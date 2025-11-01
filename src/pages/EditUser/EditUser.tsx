import { useQuery } from "@tanstack/react-query";
import { FaArrowLeft } from "react-icons/fa";
import { useOutletContext, useParams } from "react-router-dom";
import { fetchUserById } from "../../api/usersApi";
import Button from "../../components/atoms/Button";
import Loading from "../../components/atoms/Loading";
import { AddUserForm } from "../../components/molecules/AddUserForm";
import type { LayoutContextType } from "../Dashboard/Dashboard.types";

const EditUserPage = () => {
  const { id } = useParams<{ id: string }>();
  const { darkMode } = useOutletContext<LayoutContextType>();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user", id],
    queryFn: () => fetchUserById(id!),
  });

  if (isLoading) return <Loading label="Loading user data ..." />;

  return (
    <div
      className={`${
        darkMode
          ? "bg-gray-800 text-white min-h-screen"
          : "bg-gray-50 text-black min-h-screen"
      } p-6`}
    >
      <Button
        label="Back to Dashboard"
        onClick={() => window.history.back()}
        variant="danger"
        icon={<FaArrowLeft />}
        iconPosition="left"
      />
      <div className="flex items-center justify-center mt-10">
        <AddUserForm initialData={user} />
      </div>
    </div>
  );
};

export default EditUserPage;
