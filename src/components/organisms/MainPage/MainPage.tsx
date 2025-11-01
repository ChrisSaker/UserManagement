import Loading from "../../atoms/Loading";
import SearchBox from "../../atoms/Search";
import UserCard from "../../molecules/UserCards/UserCard";
import type { MainPageProps } from "./MainPage.types";

const MainPage: React.FC<MainPageProps> = ({
  users,
  darkMode,
  onSearch,
  searchTerm,
  isLoading,
}) => {
  return (
    <div
      className={`p-6 min-h-screen flex flex-col gap-4 ${
        darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <div className="w-full flex justify-center md:justify-start">
      <SearchBox
        placeholder="Search users..."
        value={searchTerm}
        onChange={onSearch}
      />
      </div>

      {isLoading && <Loading label="Searching..." />}

      {users.length > 0 ? (
        <div
          className="
    grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
    gap-5 
    place-items-center 
    sm:place-items-start sm:justify-items-start
  "
        >
          {users.map((user, index) => (
            <UserCard key={index} {...user} darkMode={darkMode} />
          ))}
        </div>
      ) : (
        !isLoading && (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-24 h-24 mb-4"
            >
              <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v2.5" />
              <path d="M3 7v10a2 2 0 002 2h7.5" />
              <circle cx="18" cy="18" r="3" />
              <line x1="20.5" y1="20.5" x2="22" y2="22" />
            </svg>

            <p className="text-lg font-medium">No matching users</p>
            <p className="text-sm">
              We couldn’t find any user for “{searchTerm}”
            </p>
          </div>
        )
      )}
    </div>
  );
};

export default MainPage;
