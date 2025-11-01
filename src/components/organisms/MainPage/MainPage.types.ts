import type { UserCardProps } from "../../molecules/UserCards/UserCard.types";

export interface MainPageProps {
  users: UserCardProps[];
  darkMode?: boolean;
  searchTerm: string;
  onSearch: (term: string) => void;
  isLoading?: boolean;
}
