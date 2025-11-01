import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getUsers } from "../../api/usersApi";
import MainPage from "../../components/organisms/MainPage";
import Loading from "../../components/atoms/Loading";
import { useOutletContext } from "react-router-dom";
import type { LayoutContextType } from "./Dashboard.types";
import type { UserCardProps } from "../../components/molecules/UserCards/UserCard.types";

const Dashboard: React.FC = () => {
  const { darkMode } = useOutletContext<LayoutContextType>();
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: users = [],
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<UserCardProps[]>({
    queryKey: ["users", searchTerm],
    queryFn: () => getUsers(searchTerm),
  });

  if (isLoading && !isFetching) return <Loading label="Loading users..." />;

  if (isError)
    return <p className="text-red-500">{(error as Error).message}</p>;

  return (
    <MainPage
      users={users}
      darkMode={darkMode}
      onSearch={setSearchTerm}
      searchTerm={searchTerm}
      isLoading={isLoading}
    />
  );
};

export default Dashboard;
