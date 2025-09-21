import "./Header.scss";
import Search from "../Search/Search";
import type { SearchSelectedType } from "../../types/Types";
import { cn } from "@/utils/common";

interface HeaderProps {
  title: string;
  subtitle?: string;
  text: string;
  searchBar?: SearchSelectedType | false;
  textCentered?: boolean;
  className?: string;
}

const Header = ({
  title,
  subtitle,
  text,
  searchBar = false,
  textCentered = true,
  className,
}: HeaderProps) => {
  return (
    <div
      className={cn(
        textCentered && "text-center items-center",
        "header w-full ",
        className
      )}
    >
      <h1>{title}</h1>
      {subtitle && <h3>{subtitle}</h3>}
      <p>{text}</p>
      {searchBar && <Search selected={searchBar} className="py-3" />}
    </div>
  );
};

export default Header;
