import Button from "../../components/atoms/Button";
import {
  AddUserForm,
  type AddUserFormProps,
} from "../../components/molecules/AddUserForm";
import type { LayoutContextType } from "../Dashboard/Dashboard.types";
import { useOutletContext } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const NewUser: React.FC<AddUserFormProps> = () => {
  const { darkMode } = useOutletContext<LayoutContextType>();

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
        <AddUserForm />
      </div>
    </div>
  );
};

export default NewUser;
