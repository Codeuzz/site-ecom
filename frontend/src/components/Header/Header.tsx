import "./Header.scss";
import Search from "../Search/Search";
import type { SearchSelectedType } from "../../types/Types";
import { cn } from "@/utils/common";

interface HeaderProps {
  title: string;
  subtitle: string;
  searchBar: SearchSelectedType;
  textCentered: boolean;
}

const Header = ({ title, subtitle, searchBar, textCentered }: HeaderProps) => {
  return (
    <div
      className={cn(
        textCentered && "text-center items-center",
        "header w-full "
      )}
    >
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {searchBar && <Search selected="product" />}
    </div>
  );
};

export default Header;
