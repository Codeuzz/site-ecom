import "./Header.scss";
import Search from "../Search/Search";
import type { SearchSelectedType } from "../../types/Types";

interface HeaderProps {
  title: string;
  subtitle: string;
  searchBar: SearchSelectedType;
}

const Header = ({ title, subtitle, searchBar }: HeaderProps) => {
  return (
    <div className="header w-full">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {searchBar && <Search selected="product" />}
    </div>
  );
};

export default Header;
